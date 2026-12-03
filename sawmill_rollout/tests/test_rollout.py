import sys
from datetime import date
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import rollout  # noqa: E402


def _tpl():
    cfg = rollout.load_config(ROOT / "program.toml")
    tasks = rollout.load_template(ROOT / "template_mill.csv")
    return cfg, rollout.schedule_template(tasks, cfg["template"]["build_complete_task"], cfg["template"]["ramp_task"])


def test_default_template_is_one_year():
    _, tpl = _tpl()
    assert tpl.build_weeks == 52
    crit = [t.id for t in tpl.tasks if t.critical]
    assert crit[0] == "T01" and crit[-1] == "T21"
    assert tpl.task("T22").total_float is None  # ramp-up is after first board


def test_negative_lag_starts_before_ntp():
    _, tpl = _tpl()
    assert tpl.task("T09").es == -20


def test_cycle_detected(tmp_path):
    p = tmp_path / "t.csv"
    p.write_text("task_id,phase,task,duration_wk,depends_on,lag_wk,long_lead,pm_effort,notes\n"
                 "A,P,a,1,B,0,N,0,\nB,P,b,1,A,0,N,0,\n")
    with pytest.raises(rollout.ConfigError, match="circular"):
        rollout._topo_order(rollout.load_template(p))


def test_unknown_dependency(tmp_path):
    p = tmp_path / "t.csv"
    p.write_text("task_id,phase,task,duration_wk,depends_on,lag_wk,long_lead,pm_effort,notes\n"
                 "A,P,a,1,ZZ,0,N,0,\n")
    with pytest.raises(rollout.ConfigError, match="unknown"):
        rollout.load_template(p)


def test_stagger_and_round_robin():
    cfg, tpl = _tpl()
    rows = rollout.load_mills(ROOT / "mills.csv", cfg["pms"]["names"])
    mills = rollout.build_mills(rows, tpl, date(2027, 1, 4), 3)
    rollout.assign_pms(mills, cfg["pms"]["names"], "round_robin")
    assert [m.pm for m in mills[:4]] == ["PM-A", "PM-B", "PM-C", "PM-A"]
    assert mills[1].ntp == date(2027, 4, 5)  # 4 Apr 2027 snapped to Monday
    assert all(m.ntp.weekday() == 0 for m in mills)
    assert max(m.first_board for m in mills) <= cfg["program"]["deadline"]


def test_pinned_pm_respected(tmp_path):
    cfg, tpl = _tpl()
    rows = rollout.load_mills(ROOT / "mills.csv", cfg["pms"]["names"])
    rows[0]["pm"] = "PM-C"
    mills = rollout.build_mills(rows, tpl, date(2027, 1, 4), 3)
    rollout.assign_pms(mills, cfg["pms"]["names"], "balance")
    assert mills[0].pm == "PM-C"
    assert {m.pm for m in mills} == set(cfg["pms"]["names"])


def test_end_to_end(tmp_path):
    assert rollout.run(["--out", str(tmp_path)]) == 0
    for f in ("report.html", "schedule.csv", "mill_summary.csv", "pm_workload.csv"):
        assert (tmp_path / f).stat().st_size > 0
