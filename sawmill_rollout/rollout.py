"""Greenfield sawmill rollout model.

Reads a one-mill template schedule (template_mill.csv), schedules it with a
forward/backward pass (critical path), clones it across the mills in
mills.csv on a staggered start, assigns each mill to a project manager, and
writes CSVs plus an interactive HTML report.

    python rollout.py                      # uses program.toml defaults
    python rollout.py --stagger-months 4   # try a scenario
    python rollout.py --assignment balance
"""

from __future__ import annotations

import argparse
import calendar
import csv
import sys
import tomllib
from collections import defaultdict
from dataclasses import dataclass, field
from datetime import date, timedelta
from pathlib import Path

HERE = Path(__file__).resolve().parent
TEMPLATE_COLUMNS = [
    "task_id", "phase", "task", "duration_wk", "depends_on",
    "lag_wk", "long_lead", "pm_effort", "notes",
]
MILL_COLUMNS = ["mill_id", "name", "location", "capacity_mmbf", "pm", "ntp_override"]


class ConfigError(Exception):
    """A problem in one of the input files, reported without a traceback."""


# --------------------------------------------------------------------------
# Data
# --------------------------------------------------------------------------

@dataclass
class Task:
    id: str
    phase: str
    name: str
    duration_wk: float
    deps: list[str]
    lag_wk: float
    long_lead: bool
    pm_effort: float
    notes: str = ""
    # Filled in by schedule_template (weeks relative to NTP).
    es: float = 0.0
    ef: float = 0.0
    total_float: float | None = None  # None = not on a path to first board
    critical: bool = False

    @property
    def is_milestone(self) -> bool:
        return self.duration_wk == 0


@dataclass
class TemplateSchedule:
    tasks: list[Task]
    build_task: str
    ramp_task: str | None

    def task(self, tid: str) -> Task:
        return next(t for t in self.tasks if t.id == tid)

    @property
    def build_weeks(self) -> float:
        return self.task(self.build_task).ef

    @property
    def ramp_weeks(self) -> float:
        return self.task(self.ramp_task).duration_wk if self.ramp_task else 0.0

    @property
    def phases(self) -> list[str]:
        seen: list[str] = []
        for t in self.tasks:
            if t.phase not in seen:
                seen.append(t.phase)
        return seen


@dataclass
class Mill:
    id: str
    name: str
    location: str
    capacity_mmbf: float
    pm: str | None
    ntp: date
    pinned_pm: bool = False
    tasks: list[dict] = field(default_factory=list)  # dated task rows
    first_board: date | None = None
    nameplate: date | None = None

    @property
    def label(self) -> str:
        return self.name


# --------------------------------------------------------------------------
# Loading
# --------------------------------------------------------------------------

def _read_csv(path: Path, required: list[str]) -> list[dict]:
    if not path.exists():
        raise ConfigError(f"File not found: {path}")
    with path.open(newline="", encoding="utf-8-sig") as f:
        reader = csv.DictReader(f)
        missing = [c for c in required if c not in (reader.fieldnames or [])]
        if missing:
            raise ConfigError(f"{path.name}: missing column(s) {missing}")
        return [
            {k: (v or "").strip() for k, v in row.items() if k}
            for row in reader
            if any((v or "").strip() for v in row.values())
        ]


def _num(value: str, what: str, default: float | None = None) -> float:
    if value == "" and default is not None:
        return default
    try:
        return float(value)
    except ValueError:
        raise ConfigError(f"{what}: '{value}' is not a number") from None


def load_template(path: Path) -> list[Task]:
    tasks: list[Task] = []
    for i, row in enumerate(_read_csv(path, TEMPLATE_COLUMNS), start=2):
        where = f"{path.name} line {i} ({row['task_id'] or '?'})"
        if not row["task_id"]:
            raise ConfigError(f"{where}: task_id is blank")
        dur = _num(row["duration_wk"], f"{where} duration_wk")
        if dur < 0:
            raise ConfigError(f"{where}: duration_wk cannot be negative")
        tasks.append(Task(
            id=row["task_id"],
            phase=row["phase"] or "Unphased",
            name=row["task"] or row["task_id"],
            duration_wk=dur,
            deps=[d.strip() for d in row["depends_on"].replace(",", ";").split(";") if d.strip()],
            lag_wk=_num(row["lag_wk"], f"{where} lag_wk", 0.0),
            long_lead=row["long_lead"].upper() in {"Y", "YES", "TRUE", "1"},
            pm_effort=_num(row["pm_effort"], f"{where} pm_effort", 0.0),
            notes=row.get("notes", ""),
        ))
    ids = [t.id for t in tasks]
    dupes = {x for x in ids if ids.count(x) > 1}
    if dupes:
        raise ConfigError(f"{path.name}: duplicate task_id(s) {sorted(dupes)}")
    for t in tasks:
        unknown = [d for d in t.deps if d not in ids]
        if unknown:
            raise ConfigError(f"{path.name}: {t.id} depends on unknown task(s) {unknown}")
    return tasks


def load_config(path: Path) -> dict:
    if not path.exists():
        raise ConfigError(f"File not found: {path}")
    with path.open("rb") as f:
        cfg = tomllib.load(f)
    for section in ("program", "template", "pms"):
        cfg.setdefault(section, {})
    p, t, m = cfg["program"], cfg["template"], cfg["pms"]
    p.setdefault("name", "Sawmill Rollout")
    p.setdefault("first_ntp", date(2027, 1, 4))
    p.setdefault("stagger_months", 3)
    p.setdefault("deadline", date(2030, 12, 31))
    t.setdefault("target_build_weeks", 52)
    t.setdefault("ramp_start_pct", 30)
    t.setdefault("ramp_task", None)
    m.setdefault("names", ["PM-A", "PM-B", "PM-C"])
    m.setdefault("capacity_fte", 1.0)
    m.setdefault("assignment", "round_robin")
    if "build_complete_task" not in t:
        raise ConfigError("program.toml: [template] build_complete_task is required")
    if m["assignment"] not in ("round_robin", "balance"):
        raise ConfigError("program.toml: [pms] assignment must be 'round_robin' or 'balance'")
    if not m["names"]:
        raise ConfigError("program.toml: [pms] names is empty")
    for key in ("first_ntp", "deadline"):
        if isinstance(p[key], str):
            p[key] = date.fromisoformat(p[key])
    return cfg


def load_mills(path: Path, pm_names: list[str]) -> list[dict]:
    rows = _read_csv(path, MILL_COLUMNS)
    if not rows:
        raise ConfigError(f"{path.name}: no mills listed")
    for i, r in enumerate(rows, start=2):
        if r["pm"] and r["pm"] not in pm_names:
            raise ConfigError(
                f"{path.name} line {i}: pm '{r['pm']}' is not in program.toml [pms] names {pm_names}")
        if r["ntp_override"]:
            try:
                date.fromisoformat(r["ntp_override"])
            except ValueError:
                raise ConfigError(
                    f"{path.name} line {i}: ntp_override '{r['ntp_override']}' must be YYYY-MM-DD") from None
        r["capacity_mmbf"] = _num(r["capacity_mmbf"], f"{path.name} line {i} capacity_mmbf", 45.0)
    return rows


# --------------------------------------------------------------------------
# Template scheduling (CPM)
# --------------------------------------------------------------------------

def _topo_order(tasks: list[Task]) -> list[Task]:
    by_id = {t.id: t for t in tasks}
    indeg = {t.id: len(t.deps) for t in tasks}
    succs: dict[str, list[str]] = defaultdict(list)
    for t in tasks:
        for d in t.deps:
            succs[d].append(t.id)
    ready = [t.id for t in tasks if indeg[t.id] == 0]
    order: list[Task] = []
    while ready:
        tid = ready.pop(0)
        order.append(by_id[tid])
        for s in succs[tid]:
            indeg[s] -= 1
            if indeg[s] == 0:
                ready.append(s)
    if len(order) != len(tasks):
        stuck = sorted(tid for tid, n in indeg.items() if n > 0)
        raise ConfigError(f"template: circular dependency among {stuck}")
    return order


def schedule_template(tasks: list[Task], build_task: str, ramp_task: str | None) -> TemplateSchedule:
    """Forward pass for early dates, backward pass from the build milestone for float.

    Dependencies are finish-to-start plus lag. A task with no dependencies
    starts at week `lag_wk` (so a negative lag means 'before NTP').
    """
    ids = {t.id for t in tasks}
    for key, tid in (("build_complete_task", build_task), ("ramp_task", ramp_task)):
        if tid and tid not in ids:
            raise ConfigError(f"program.toml: {key} '{tid}' is not a task in the template")

    order = _topo_order(tasks)
    by_id = {t.id: t for t in tasks}
    for t in order:
        t.es = max((by_id[d].ef for d in t.deps), default=0.0) + t.lag_wk
        t.ef = t.es + t.duration_wk

    # Backward pass over the tasks that feed the build milestone.
    feeds: set[str] = set()
    stack = [build_task]
    while stack:
        tid = stack.pop()
        if tid not in feeds:
            feeds.add(tid)
            stack.extend(by_id[tid].deps)
    lf: dict[str, float] = {}
    for t in reversed(order):
        if t.id not in feeds:
            continue
        succ = [s for s in tasks if t.id in s.deps and s.id in feeds]
        if t.id == build_task or not succ:
            lf[t.id] = by_id[build_task].ef
        else:
            lf[t.id] = min(lf[s.id] - s.duration_wk - s.lag_wk for s in succ)
        t.total_float = round(lf[t.id] - t.ef, 6)
        t.critical = abs(t.total_float) < 1e-6
    return TemplateSchedule(tasks=tasks, build_task=build_task, ramp_task=ramp_task)


# --------------------------------------------------------------------------
# Program: stagger, date, assign
# --------------------------------------------------------------------------

def add_months(d: date, months: float) -> date:
    whole = int(months)
    y, m = divmod(d.month - 1 + whole, 12)
    y, m = d.year + y, m + 1
    out = date(y, m, min(d.day, calendar.monthrange(y, m)[1]))
    return out + timedelta(days=round((months - whole) * 30.4375))


def to_monday(d: date) -> date:
    return d + timedelta(days=(7 - d.weekday()) % 7)


def wk(d: date, weeks: float) -> date:
    return d + timedelta(days=round(weeks * 7))


def build_mills(rows: list[dict], tpl: TemplateSchedule, first_ntp: date, stagger_months: float) -> list[Mill]:
    mills = []
    for i, r in enumerate(rows):
        ntp = (date.fromisoformat(r["ntp_override"]) if r["ntp_override"]
               else to_monday(add_months(first_ntp, i * stagger_months)))
        mill = Mill(id=r["mill_id"], name=r["name"] or r["mill_id"], location=r["location"],
                    capacity_mmbf=r["capacity_mmbf"], pm=r["pm"] or None, ntp=ntp,
                    pinned_pm=bool(r["pm"]))
        for t in tpl.tasks:
            mill.tasks.append({
                "task_id": t.id, "phase": t.phase, "task": t.name,
                "start": wk(ntp, t.es), "finish": wk(ntp, t.ef),
                "start_wk": t.es, "finish_wk": t.ef, "duration_wk": t.duration_wk,
                "long_lead": t.long_lead, "critical": t.critical,
                "float_wk": t.total_float, "pm_effort": t.pm_effort,
                "milestone": t.is_milestone,
            })
        mill.first_board = wk(ntp, tpl.task(tpl.build_task).ef)
        mill.nameplate = wk(ntp, tpl.task(tpl.ramp_task).ef) if tpl.ramp_task else mill.first_board
        mills.append(mill)
    return mills


def week_grid(mills: list[Mill]) -> list[date]:
    start = min(t["start"] for m in mills for t in m.tasks)
    end = max(t["finish"] for m in mills for t in m.tasks)
    start -= timedelta(days=start.weekday())
    weeks = []
    d = start
    while d <= end:
        weeks.append(d)
        d += timedelta(days=7)
    return weeks


def mill_load(mill: Mill, weeks: list[date]) -> list[float]:
    """PM FTE this mill needs in each week (task effort x fraction of week active)."""
    load = [0.0] * len(weeks)
    for t in mill.tasks:
        if t["milestone"] or t["pm_effort"] == 0:
            continue
        for i, w in enumerate(weeks):
            w_end = w + timedelta(days=7)
            overlap = (min(w_end, t["finish"]) - max(w, t["start"])).days
            if overlap > 0:
                load[i] += t["pm_effort"] * overlap / 7
    return load


def assign_pms(mills: list[Mill], pm_names: list[str], method: str) -> None:
    """Fill in mill.pm for mills without a pinned PM."""
    if method == "round_robin":
        k = 0
        for m in sorted(mills, key=lambda m: m.ntp):
            if not m.pinned_pm:
                m.pm = pm_names[k % len(pm_names)]
                k += 1
        return
    # balance: in NTP order, give each mill to the PM whose peak load over
    # that mill's span stays lowest (ties -> fewer mills, then list order).
    weeks = week_grid(mills)
    loads = {m.id: mill_load(m, weeks) for m in mills}
    pm_load = {p: [0.0] * len(weeks) for p in pm_names}
    count = {p: 0 for p in pm_names}
    for m in sorted(mills, key=lambda m: (not m.pinned_pm, m.ntp)):
        if not m.pinned_pm:
            span = [i for i, v in enumerate(loads[m.id]) if v > 0]

            def score(p: str) -> tuple:
                peak = max((pm_load[p][i] + loads[m.id][i] for i in span), default=0.0)
                return (round(peak, 6), count[p], pm_names.index(p))

            m.pm = min(pm_names, key=score)
        count[m.pm] += 1
        pm_load[m.pm] = [a + b for a, b in zip(pm_load[m.pm], loads[m.id])]


def pm_workload(mills: list[Mill], pm_names: list[str]) -> tuple[list[date], dict, dict]:
    """Returns (weeks, {pm: [fte]}, {pm: [{mill: fte}]})."""
    weeks = week_grid(mills)
    total = {p: [0.0] * len(weeks) for p in pm_names}
    detail = {p: [dict() for _ in weeks] for p in pm_names}
    for m in mills:
        for i, v in enumerate(mill_load(m, weeks)):
            if v > 0:
                total[m.pm][i] += v
                detail[m.pm][i][m.name] = v
    return weeks, total, detail


def capacity_weeks(mills: list[Mill], through: date) -> list[date]:
    """Weekly grid from the first first-board to the end of `through`'s year (at least)."""
    end = date(max(through.year, max(m.nameplate for m in mills).year), 12, 31)
    d = min(m.first_board for m in mills)
    d -= timedelta(days=d.weekday() + 7)
    out = []
    while d <= end:
        out.append(d)
        d += timedelta(days=7)
    return out


def capacity_curve(mills: list[Mill], weeks: list[date], ramp_start_pct: float) -> tuple[list, list]:
    """Weekly (nameplate installed, effective ramped) capacity in MMBF/yr."""
    installed, effective = [], []
    for w in weeks:
        inst = eff = 0.0
        for m in mills:
            if w >= m.first_board:
                inst += m.capacity_mmbf
                span = (m.nameplate - m.first_board).days
                frac = 1.0 if span <= 0 else min(1.0, (w - m.first_board).days / span)
                eff += m.capacity_mmbf * (ramp_start_pct / 100 + (1 - ramp_start_pct / 100) * frac)
        installed.append(inst)
        effective.append(eff)
    return installed, effective


def annual_production(weeks: list[date], effective: list[float]) -> dict[int, float]:
    out: dict[int, float] = defaultdict(float)
    for w, rate in zip(weeks, effective):
        for d in range(7):
            day = w + timedelta(days=d)
            if day > date(weeks[-1].year, 12, 31):
                break
            out[day.year] += rate / (366 if calendar.isleap(day.year) else 365)
    return {y: v for y, v in sorted(out.items()) if v > 0}


# --------------------------------------------------------------------------
# Checks
# --------------------------------------------------------------------------

def find_issues(tpl: TemplateSchedule, mills: list[Mill], cfg: dict,
                weeks: list[date], total: dict, today: date | None = None) -> list[tuple[str, str]]:
    """List of (level, message); level is 'warn' or 'info'."""
    issues: list[tuple[str, str]] = []
    today = today or date.today()
    for m in mills:
        past = [t for t in m.tasks if t["start"] < today and not t["milestone"]]
        if past:
            first = min(past, key=lambda t: t["start"])
            issues.append(("warn", f"{m.name}: {len(past)} task(s) should already have started "
                                   f"(earliest: {first['task']} on {first['start']:%d %b %Y}). "
                                   f"Move first_ntp later or confirm they are under way."))
    target = cfg["template"]["target_build_weeks"]
    if tpl.build_weeks > target + 1e-6:
        crit = ", ".join(t.id for t in tpl.tasks if t.critical)
        issues.append(("warn", f"One mill takes {tpl.build_weeks:g} weeks from NTP to first board, "
                               f"over the {target}-week target. Critical path: {crit}."))
    deadline = cfg["program"]["deadline"]
    late = [m for m in mills if m.first_board > deadline]
    for m in late:
        issues.append(("warn", f"{m.name} hits first board on {m.first_board:%d %b %Y}, "
                               f"after the {deadline:%d %b %Y} deadline."))
    cap = cfg["pms"]["capacity_fte"]
    for pm, series in total.items():
        over = [i for i, v in enumerate(series) if v > cap + 1e-6]
        if over:
            peak = max(series)
            issues.append(("warn", f"{pm} is over {cap:g} FTE for {len(over)} weeks "
                                   f"(first {weeks[over[0]]:%b %Y}, peak {peak:.2f} FTE)."))
    for t in tpl.tasks:
        if t.es < 0:
            issues.append(("info", f"{t.id} {t.name} starts {-t.es:g} weeks before NTP. Each mill's "
                                   f"order has to be committed ahead of its build window."))
    ll_crit = [t for t in tpl.tasks if t.long_lead and t.critical]
    for t in ll_crit:
        issues.append(("info", f"Long-lead item {t.id} {t.name} is on the critical path: "
                               f"any slip in its delivery moves first board."))
    near = [t for t in tpl.tasks if t.long_lead and not t.critical
            and t.total_float is not None and t.total_float <= 4]
    for t in near:
        issues.append(("info", f"Long-lead item {t.id} {t.name} has only {t.total_float:g} weeks of float."))
    return issues


# --------------------------------------------------------------------------
# Output
# --------------------------------------------------------------------------

def write_csvs(out: Path, mills: list[Mill], weeks: list[date], total: dict) -> None:
    with (out / "schedule.csv").open("w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["mill_id", "mill", "pm", "task_id", "phase", "task", "start", "finish",
                    "duration_wk", "long_lead", "critical", "float_wk"])
        for m in mills:
            for t in m.tasks:
                w.writerow([m.id, m.name, m.pm, t["task_id"], t["phase"], t["task"],
                            t["start"].isoformat(), t["finish"].isoformat(), f"{t['duration_wk']:g}",
                            "Y" if t["long_lead"] else "N", "Y" if t["critical"] else "N",
                            "" if t["float_wk"] is None else f"{t['float_wk']:g}"])
    with (out / "mill_summary.csv").open("w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["mill_id", "mill", "location", "pm", "capacity_mmbf", "first_commitment",
                    "ntp", "first_board", "nameplate"])
        for m in mills:
            first = min(t["start"] for t in m.tasks)
            w.writerow([m.id, m.name, m.location, m.pm, f"{m.capacity_mmbf:g}", first.isoformat(),
                        m.ntp.isoformat(), m.first_board.isoformat(), m.nameplate.isoformat()])
    with (out / "pm_workload.csv").open("w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["week"] + list(total))
        for i, d in enumerate(weeks):
            w.writerow([d.isoformat()] + [f"{total[p][i]:.3f}" for p in total])


def run(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--config", type=Path, default=HERE / "program.toml")
    ap.add_argument("--template", type=Path, default=HERE / "template_mill.csv")
    ap.add_argument("--mills", type=Path, default=HERE / "mills.csv")
    ap.add_argument("--out", type=Path, default=HERE / "output")
    ap.add_argument("--first-ntp", type=date.fromisoformat, help="YYYY-MM-DD; overrides program.toml")
    ap.add_argument("--stagger-months", type=float, help="overrides program.toml")
    ap.add_argument("--assignment", choices=["round_robin", "balance"], help="overrides program.toml")
    args = ap.parse_args(argv)

    try:
        cfg = load_config(args.config)
        if args.first_ntp:
            cfg["program"]["first_ntp"] = args.first_ntp
        if args.stagger_months is not None:
            cfg["program"]["stagger_months"] = args.stagger_months
        if args.assignment:
            cfg["pms"]["assignment"] = args.assignment
        pm_names = cfg["pms"]["names"]
        tpl = schedule_template(load_template(args.template),
                                cfg["template"]["build_complete_task"], cfg["template"]["ramp_task"])
        mills = build_mills(load_mills(args.mills, pm_names), tpl,
                            cfg["program"]["first_ntp"], cfg["program"]["stagger_months"])
    except ConfigError as e:
        print(f"Error: {e}", file=sys.stderr)
        return 2

    assign_pms(mills, pm_names, cfg["pms"]["assignment"])
    weeks, total, detail = pm_workload(mills, pm_names)
    cap_weeks = capacity_weeks(mills, cfg["program"]["deadline"])
    installed, effective = capacity_curve(mills, cap_weeks, cfg["template"]["ramp_start_pct"])
    production = annual_production(cap_weeks, effective)
    issues = find_issues(tpl, mills, cfg, weeks, total)

    args.out.mkdir(parents=True, exist_ok=True)
    write_csvs(args.out, mills, weeks, total)

    import charts  # imported late so --help works without plotly installed
    charts.write_report(args.out / "report.html", cfg=cfg, tpl=tpl, mills=mills, weeks=weeks,
                        total=total, detail=detail, cap_weeks=cap_weeks, installed=installed, effective=effective,
                        production=production, issues=issues)

    deadline = cfg["program"]["deadline"]
    last = max(m.first_board for m in mills)
    print(f"{len(mills)} mills | build {tpl.build_weeks:g} wk | stagger {cfg['program']['stagger_months']:g} mo"
          f" | last first board {last} | buffer {(deadline - last).days / 30.44:.1f} mo")
    for pm in pm_names:
        n = sum(1 for m in mills if m.pm == pm)
        print(f"  {pm}: {n} mills, peak {max(total[pm]):.2f} FTE")
    for level, msg in issues:
        print(f"  [{level.upper()}] {msg}")
    print(f"Wrote {args.out}/report.html, schedule.csv, mill_summary.csv, pm_workload.csv")
    return 0


if __name__ == "__main__":
    sys.exit(run())
