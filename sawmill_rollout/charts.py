"""Plotly charts and the single-file HTML report for rollout.py."""

from __future__ import annotations

import html
from datetime import date, datetime, timedelta

import plotly.graph_objects as go
from plotly.subplots import make_subplots

# Categorical slots in fixed order (validated palette, light surface).
SLOTS = ["#257de0", "#f47230", "#00b894", "#f2a600", "#ee7fac", "#008a17", "#6a4ce2", "#ec4647"]
OTHER = "#9c9c9c"
TEXT = "#191919"
TEXT_2 = "#666666"
GRID = "#ececec"
SURFACE = "#ffffff"
FONT = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
MS_PER_DAY = 86_400_000


def slot(i: int) -> str:
    return SLOTS[i] if i < len(SLOTS) else OTHER


def rgba(hex_color: str, a: float) -> str:
    h = hex_color.lstrip("#")
    r, g, b = (int(h[i:i + 2], 16) for i in (0, 2, 4))
    return f"rgba({r},{g},{b},{a})"


def _base_layout(fig: go.Figure, height: int, **kw) -> None:
    fig.update_layout(
        height=height, template="none", paper_bgcolor=SURFACE, plot_bgcolor=SURFACE,
        font=dict(family=FONT, size=12, color=TEXT),
        margin=dict(l=10, r=20, t=40, b=40),
        hoverlabel=dict(bgcolor=SURFACE, bordercolor="#d0d0d0", font=dict(family=FONT, color=TEXT)),
        legend=dict(orientation="h", yanchor="bottom", y=1.02, xanchor="left", x=0,
                    font=dict(color=TEXT_2)),
        **kw,
    )
    fig.update_xaxes(showgrid=True, gridcolor=GRID, zeroline=False, linecolor="#d0d0d0",
                     tickfont=dict(color=TEXT_2), automargin=True)
    fig.update_yaxes(showgrid=False, zeroline=False, tickfont=dict(color=TEXT), automargin=True)


def _vline(fig: go.Figure, x, label: str, dash: str = "dash", color: str = TEXT, row=None, col=None) -> None:
    """Vertical reference line with a label (works on date axes, unlike add_vline annotations)."""
    fig.add_shape(type="line", x0=x, x1=x, y0=0, y1=1, yref="paper", xref="x",
                  line=dict(color=color, width=1.5, dash=dash), layer="below")
    fig.add_annotation(x=x, y=1, yref="paper", xref="x", text=label, showarrow=False,
                       xanchor="right", yanchor="bottom", font=dict(size=11, color=TEXT_2))


def _fmt(d: date) -> str:
    return d.strftime("%d %b %Y")


def _iso(d: date) -> str:
    return datetime(d.year, d.month, d.day).isoformat()


def _span_ms(a: date, b: date) -> float:
    return (b - a).days * MS_PER_DAY


# --------------------------------------------------------------------------
# Program Gantt
# --------------------------------------------------------------------------

def program_gantt(mills, pm_names, cfg) -> go.Figure:
    fig = go.Figure()
    pm_color = {p: slot(i) for i, p in enumerate(pm_names)}
    label = {m.id: f"{m.name} · {m.pm}" for m in mills}
    ramp_pct = cfg["template"]["ramp_start_pct"]

    for pm in pm_names:
        own = [m for m in mills if m.pm == pm]
        if not own:
            continue
        c = pm_color[pm]
        # Pre-NTP commitments: thin bar from the earliest task start to NTP.
        pre = [(m, min(t["start"] for t in m.tasks)) for m in own]
        pre = [(m, s) for m, s in pre if s < m.ntp]
        if pre:
            fig.add_trace(go.Bar(
                orientation="h", y=[label[m.id] for m, _ in pre],
                base=[_iso(s) for _, s in pre], x=[_span_ms(s, m.ntp) for m, s in pre],
                width=0.18, marker=dict(color=c), legendgroup="pre", showlegend=False,
                customdata=[[m.name, _fmt(s), _fmt(m.ntp),
                             "<br>".join(f"• {t['task']} ({_fmt(t['start'])})"
                                         for t in m.tasks if t["start"] < m.ntp)] for m, s in pre],
                hovertemplate="<b>%{customdata[0]}: pre-NTP orders</b><br>%{customdata[1]} → NTP %{customdata[2]}"
                              "<br>%{customdata[3]}<extra></extra>",
            ))
        # Build: NTP -> first board.
        fig.add_trace(go.Bar(
            orientation="h", y=[label[m.id] for m in own],
            base=[_iso(m.ntp) for m in own], x=[_span_ms(m.ntp, m.first_board) for m in own],
            width=0.6, marker=dict(color=c, line=dict(color=SURFACE, width=1)),
            name=pm, legendgroup=pm,
            customdata=[[m.name, m.pm, m.location, _fmt(m.ntp), _fmt(m.first_board),
                         "<br>".join(f"• {t['task']}: {_fmt(t['finish'])}" for t in m.tasks if t["long_lead"])]
                        for m in own],
            hovertemplate="<b>%{customdata[0]}</b> · %{customdata[1]} · %{customdata[2]}"
                          "<br>NTP %{customdata[3]} → first board %{customdata[4]}"
                          "<br><b>Long-lead deliveries</b><br>%{customdata[5]}<extra></extra>",
        ))
        # Ramp-up: first board -> nameplate (hatched).
        fig.add_trace(go.Bar(
            orientation="h", y=[label[m.id] for m in own],
            base=[_iso(m.first_board) for m in own], x=[_span_ms(m.first_board, m.nameplate) for m in own],
            width=0.6, marker=dict(color=SURFACE, line=dict(color=c, width=1),
                                   pattern=dict(shape="/", fgcolor=c, bgcolor=SURFACE, solidity=0.35)),
            legendgroup=pm, showlegend=False,
            customdata=[[m.name, _fmt(m.first_board), _fmt(m.nameplate), m.capacity_mmbf] for m in own],
            hovertemplate=f"<b>%{{customdata[0]}}: ramp-up</b><br>%{{customdata[1]}} → %{{customdata[2]}}"
                          f"<br>{ramp_pct:g}% → 100% of %{{customdata[3]:g}} MMBF/yr<extra></extra>",
        ))

    # First-board milestones.
    fig.add_trace(go.Scatter(
        x=[_iso(m.first_board) for m in mills], y=[label[m.id] for m in mills], mode="markers",
        marker=dict(symbol="diamond", size=10, color=TEXT, line=dict(color=SURFACE, width=2)),
        name="First board", customdata=[[m.name, _fmt(m.first_board)] for m in mills],
        hovertemplate="<b>%{customdata[0]}</b><br>First board %{customdata[1]}<extra></extra>",
    ))
    # Legend keys for the encodings shared across PMs.
    fig.add_trace(go.Bar(x=[None], y=[None], orientation="h", name="Ramp-up to nameplate",
                         marker=dict(color=SURFACE, line=dict(color=TEXT_2, width=1),
                                     pattern=dict(shape="/", fgcolor=TEXT_2, solidity=0.35))))
    if any(min(t["start"] for t in m.tasks) < m.ntp for m in mills):
        fig.add_trace(go.Scatter(x=[None], y=[None], mode="lines", name="Pre-NTP long-lead orders",
                                 line=dict(color=TEXT_2, width=4)))

    deadline = cfg["program"]["deadline"]
    _vline(fig, _iso(deadline), f"Deadline {_fmt(deadline)}")
    today = date.today()
    lo = min(min(t["start"] for t in m.tasks) for m in mills)
    if lo <= today <= max(m.nameplate for m in mills):
        _vline(fig, _iso(today), "Today", dash="dot", color=TEXT_2)

    _base_layout(fig, height=110 + 38 * len(mills), barmode="overlay", bargap=0.3, barcornerradius=4)
    fig.update_yaxes(autorange="reversed", categoryorder="array",
                     categoryarray=[label[m.id] for m in sorted(mills, key=lambda m: m.ntp)])
    fig.update_xaxes(type="date", dtick="M6", tickformat="%b %Y")
    return fig


# --------------------------------------------------------------------------
# Template (one-mill) Gantt
# --------------------------------------------------------------------------

def template_gantt(tpl) -> go.Figure:
    fig = go.Figure()
    phases = tpl.phases
    rows = [f"{t.id}  {t.name[:42]}{'…' if len(t.name) > 42 else ''}{'  [LL]' if t.long_lead else ''}"
            for t in tpl.tasks]
    row_of = {t.id: r for t, r in zip(tpl.tasks, rows)}

    for i, ph in enumerate(phases):
        ts = [t for t in tpl.tasks if t.phase == ph and not t.is_milestone]
        if not ts:
            continue
        c = slot(i)
        is_ramp = tpl.ramp_task is not None and all(t.id == tpl.ramp_task for t in ts)
        marker = dict(color=c,
                      line=dict(color=[TEXT if t.critical else SURFACE for t in ts],
                                width=[2.5 if t.critical else 1 for t in ts]))
        if is_ramp:
            marker.update(color=SURFACE, pattern=dict(shape="/", fgcolor=c, bgcolor=SURFACE, solidity=0.35))
            marker["line"] = dict(color=c, width=1)
        fig.add_trace(go.Bar(
            orientation="h", y=[row_of[t.id] for t in ts], base=[t.es for t in ts],
            x=[t.duration_wk for t in ts], width=0.62, marker=marker, name=ph,
            legendgroup=ph, showlegend=False,
            customdata=[[t.id, t.name, t.es, t.ef, t.duration_wk, ", ".join(t.deps) or "—",
                         f"{t.lag_wk:+g} wk" if t.lag_wk else "none",
                         "critical" if t.critical else
                         ("n/a (after first board)" if t.total_float is None else f"{t.total_float:g} wk float"),
                         t.pm_effort, html.escape(t.notes) or "—"] for t in ts],
            hovertemplate="<b>%{customdata[0]} %{customdata[1]}</b><br>Week %{customdata[2]:g} → %{customdata[3]:g}"
                          " (%{customdata[4]:g} wk)<br>Depends on %{customdata[5]} · lag %{customdata[6]}"
                          "<br>%{customdata[7]} · PM effort %{customdata[8]:.2f} FTE<br>%{customdata[9]}<extra></extra>",
        ))
        legend_marker = dict(color=c)
        if is_ramp:
            legend_marker = dict(color=SURFACE, line=dict(color=c, width=1),
                                 pattern=dict(shape="/", fgcolor=c, bgcolor=SURFACE, solidity=0.35))
        fig.add_trace(go.Bar(x=[None], y=[None], orientation="h", name=ph, legendgroup=ph, marker=legend_marker))
    ms = [t for t in tpl.tasks if t.is_milestone]
    if ms:
        fig.add_trace(go.Scatter(
            x=[t.es for t in ms], y=[row_of[t.id] for t in ms], mode="markers", name="Milestone",
            marker=dict(symbol="diamond", size=12, color=TEXT, line=dict(color=SURFACE, width=2)),
            customdata=[[t.id, t.name, t.es] for t in ms],
            hovertemplate="<b>%{customdata[0]} %{customdata[1]}</b><br>Week %{customdata[2]:g}<extra></extra>",
        ))
    fig.add_trace(go.Bar(x=[None], y=[None], orientation="h", name="Critical path (dark outline)",
                         marker=dict(color=SURFACE, line=dict(color=TEXT, width=2.5))))

    fig.add_shape(type="line", x0=0, x1=0, y0=0, y1=1, yref="paper", line=dict(color=TEXT_2, width=1.5, dash="dot"))
    fig.add_annotation(x=0, y=1, yref="paper", text="NTP", showarrow=False, xanchor="right", yanchor="bottom",
                       font=dict(size=11, color=TEXT_2))
    _vline(fig, tpl.build_weeks, f"First board · wk {tpl.build_weeks:g}")

    _base_layout(fig, height=130 + 26 * len(rows), barmode="overlay", barcornerradius=4)
    fig.update_yaxes(autorange="reversed", categoryorder="array", categoryarray=rows, tickfont=dict(size=11))
    fig.update_xaxes(title=dict(text="Weeks from NTP", font=dict(color=TEXT_2)), dtick=4)
    return fig


# --------------------------------------------------------------------------
# PM workload
# --------------------------------------------------------------------------

def workload_chart(weeks, total, detail, pm_names, mills, cap) -> go.Figure:
    n = len(pm_names)
    counts = {p: sum(1 for m in mills if m.pm == p) for p in pm_names}
    titles = [f"<b>{p}</b> · {counts[p]} mills · peak {max(total[p]):.2f} FTE" for p in pm_names]
    fig = make_subplots(rows=n, cols=1, shared_xaxes=True, vertical_spacing=0.07, subplot_titles=titles)
    x = [_iso(w) for w in weeks]
    ymax = max(cap, max(max(v) for v in total.values())) * 1.15

    for i, pm in enumerate(pm_names):
        c = slot(i)
        breakdown = ["<br>".join(f"{k}: {v:.2f}" for k, v in sorted(d.items())) or "idle" for d in detail[pm]]
        fig.add_trace(go.Scatter(
            x=x, y=total[pm], mode="lines", line=dict(color=c, width=2, shape="hv"),
            fill="tozeroy", fillcolor=rgba(c, 0.18), name=pm, showlegend=False,
            customdata=breakdown,
            hovertemplate=f"<b>{pm}</b> · week of %{{x|%d %b %Y}}<br>%{{y:.2f}} FTE<br>%{{customdata}}<extra></extra>",
        ), row=i + 1, col=1)
        over = [v if v > cap + 1e-6 else None for v in total[pm]]
        if any(v is not None for v in over):
            fig.add_trace(go.Scatter(x=x, y=over, mode="lines", line=dict(color=TEXT, width=3, shape="hv"),
                                     name="Over capacity", showlegend=(i == 0), legendgroup="over",
                                     hoverinfo="skip", connectgaps=False), row=i + 1, col=1)
        fig.add_hline(y=cap, line=dict(color=TEXT_2, width=1, dash="dash"), row=i + 1, col=1)
        fig.update_yaxes(range=[0, ymax], row=i + 1, col=1, title=dict(text="FTE", font=dict(color=TEXT_2)))
    fig.add_annotation(xref="paper", x=1, yref="y", y=cap, text=f"{cap:g} FTE capacity", showarrow=False,
                       xanchor="right", yanchor="bottom", font=dict(size=11, color=TEXT_2))

    _base_layout(fig, height=120 + 170 * n, hovermode="x")
    fig.update_yaxes(showgrid=True, gridcolor=GRID, tickfont=dict(color=TEXT_2))
    fig.update_xaxes(type="date", dtick="M6", tickformat="%b %Y")
    for a in fig.layout.annotations[:n]:
        a.update(x=0, xanchor="left", font=dict(size=13, color=TEXT))
    return fig


# --------------------------------------------------------------------------
# Capacity
# --------------------------------------------------------------------------

def capacity_chart(weeks, installed, effective, cfg) -> go.Figure:
    fig = go.Figure()
    x = [_iso(w) for w in weeks]
    fig.add_trace(go.Scatter(x=x, y=installed, mode="lines", line=dict(color=slot(0), width=2, shape="hv"),
                             name="Nameplate installed",
                             hovertemplate="Nameplate %{y:.0f} MMBF/yr<extra></extra>"))
    fig.add_trace(go.Scatter(x=x, y=effective, mode="lines", line=dict(color=slot(1), width=2),
                             name="Effective (with ramp-up)",
                             hovertemplate="Effective %{y:.0f} MMBF/yr<extra></extra>"))
    for y, name in ((installed[-1], "Nameplate"), (effective[-1], "Effective")):
        fig.add_annotation(x=x[-1], y=y, text=f"{name} {y:.0f}", showarrow=False, xanchor="left",
                           xshift=6, yshift=10 if name == "Nameplate" else -10, font=dict(color=TEXT, size=11))
    deadline = cfg["program"]["deadline"]
    _vline(fig, _iso(deadline), f"Deadline {_fmt(deadline)}")
    _base_layout(fig, height=360, hovermode="x unified")
    fig.update_layout(margin=dict(r=110))
    fig.update_yaxes(title=dict(text="MMBF / year", font=dict(color=TEXT_2)), showgrid=True, gridcolor=GRID,
                     tickfont=dict(color=TEXT_2), rangemode="tozero")
    fig.update_xaxes(type="date", dtick="M6", tickformat="%b %Y")
    return fig


# --------------------------------------------------------------------------
# Report
# --------------------------------------------------------------------------

CSS = """
:root { --surface:#fff; --page:#f6f6f4; --text:#191919; --text-2:#666; --line:#e3e3e3; --warn:#b54708; --info:#2370cd; }
* { box-sizing:border-box; }
body { margin:0; background:var(--page); color:var(--text); font:14px/1.45 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif; }
main { max-width:1280px; margin:0 auto; padding:28px 24px 60px; }
h1 { font-size:24px; margin:0 0 4px; } h2 { font-size:17px; margin:0 0 2px; }
.sub { color:var(--text-2); margin:0 0 20px; }
.kpis { display:grid; grid-template-columns:repeat(auto-fit,minmax(170px,1fr)); gap:12px; margin-bottom:16px; }
.kpi { background:var(--surface); border:1px solid var(--line); border-radius:10px; padding:12px 14px; }
.kpi .v { font-size:24px; font-weight:650; font-variant-numeric:tabular-nums; }
.kpi .l { color:var(--text-2); font-size:12px; }
.card { background:var(--surface); border:1px solid var(--line); border-radius:10px; padding:16px 18px; margin-bottom:16px; }
.card p.note { color:var(--text-2); margin:0 0 6px; font-size:13px; }
ul.issues { list-style:none; padding:0; margin:0; }
ul.issues li { padding:6px 0; border-top:1px solid var(--line); display:flex; gap:10px; }
ul.issues li:first-child { border-top:0; }
.tag { font-size:11px; font-weight:650; border-radius:4px; padding:1px 6px; height:fit-content; white-space:nowrap; }
.tag.warn { color:var(--warn); border:1px solid var(--warn); } .tag.info { color:var(--info); border:1px solid var(--info); }
table { border-collapse:collapse; width:100%; font-size:13px; font-variant-numeric:tabular-nums; }
th, td { text-align:left; padding:5px 8px; border-bottom:1px solid var(--line); }
th { color:var(--text-2); font-weight:600; } td.n, th.n { text-align:right; }
.grid2 { display:grid; grid-template-columns:2fr 1fr; gap:16px; } @media (max-width:900px) { .grid2 { grid-template-columns:1fr; } }
details summary { cursor:pointer; color:var(--text-2); margin-top:8px; }
"""


def _table(headers, rows, numeric=()) -> str:
    th = "".join(f'<th class="{"n" if i in numeric else ""}">{html.escape(h)}</th>' for i, h in enumerate(headers))
    body = "".join("<tr>" + "".join(f'<td class="{"n" if i in numeric else ""}">{html.escape(str(c))}</td>'
                                     for i, c in enumerate(r)) + "</tr>" for r in rows)
    return f"<table><thead><tr>{th}</tr></thead><tbody>{body}</tbody></table>"


def write_report(path, *, cfg, tpl, mills, weeks, total, detail, cap_weeks, installed, effective, production, issues) -> None:
    pm_names = cfg["pms"]["names"]
    cap = cfg["pms"]["capacity_fte"]
    deadline = cfg["program"]["deadline"]
    last = max(m.first_board for m in mills)
    buffer_mo = (deadline - last).days / 30.44
    peak = max(max(v) for v in total.values())
    total_cap = sum(m.capacity_mmbf for m in mills)

    plot_cfg = {"displaylogo": False, "responsive": True, "modeBarButtonsToRemove": ["toImage"]}
    figs = {
        "gantt": program_gantt(mills, pm_names, cfg),
        "workload": workload_chart(weeks, total, detail, pm_names, mills, cap),
        "template": template_gantt(tpl),
        "capacity": capacity_chart(cap_weeks, installed, effective, cfg),
    }
    div = {}
    for i, (k, f) in enumerate(figs.items()):
        div[k] = f.to_html(full_html=False, include_plotlyjs=(i == 0), config=plot_cfg)

    kpis = [
        (f"{len(mills)}", "mills"),
        (f"{total_cap:,.0f}", "MMBF/yr nameplate"),
        (f"{tpl.build_weeks:g} wk", "NTP → first board, per mill"),
        (last.strftime("%b %Y"), "last mill first board"),
        (f"{buffer_mo:+.1f} mo", f"buffer to {deadline:%d %b %Y}"),
        (f"{peak:.2f}", f"peak PM load, FTE (cap {cap:g})"),
    ]
    kpi_html = "".join(f'<div class="kpi"><div class="v">{html.escape(v)}</div><div class="l">{html.escape(l)}</div></div>'
                       for v, l in kpis)
    issue_html = "".join(f'<li><span class="tag {lvl}">{"CHECK" if lvl == "warn" else "NOTE"}</span>'
                         f"<span>{html.escape(msg)}</span></li>" for lvl, msg in issues) or "<li>No issues found.</li>"

    mill_rows = [[m.name, m.location, m.pm, f"{m.capacity_mmbf:g}", _fmt(min(t['start'] for t in m.tasks)),
                  _fmt(m.ntp), _fmt(m.first_board), _fmt(m.nameplate)] for m in sorted(mills, key=lambda m: m.ntp)]
    mill_tbl = _table(["Mill", "Location", "PM", "MMBF/yr", "First commitment", "NTP", "First board", "Nameplate"],
                      mill_rows, numeric={3})
    prod_tbl = _table(["Year", "Est. production (MMBF)"], [[y, f"{v:,.0f}"] for y, v in production.items()], numeric={1})
    tpl_rows = [[t.id, t.phase, t.name, f"{t.duration_wk:g}", ", ".join(t.deps) or "—", f"{t.lag_wk:g}",
                 "Y" if t.long_lead else "", f"{t.es:g}", f"{t.ef:g}",
                 "crit" if t.critical else ("—" if t.total_float is None else f"{t.total_float:g}"),
                 f"{t.pm_effort:.2f}"] for t in tpl.tasks]
    tpl_tbl = _table(["ID", "Phase", "Task", "Dur", "Depends", "Lag", "LL", "Start wk", "End wk", "Float", "PM FTE"],
                     tpl_rows, numeric={3, 5, 7, 8, 9, 10})

    p = cfg["program"]
    doc = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(p['name'])}</title><style>{CSS}</style></head>
<body><main>
<h1>{html.escape(p['name'])}</h1>
<p class="sub">{len(mills)} mills × {mills[0].capacity_mmbf:g} MMBF/yr · first NTP {_fmt(min(m.ntp for m in mills))} ·
stagger {p['stagger_months']:g} months · PM assignment: {cfg['pms']['assignment'].replace('_', '-')} ·
generated {date.today():%d %b %Y}</p>
<div class="kpis">{kpi_html}</div>
<div class="card"><h2>Checks</h2>
<ul class="issues">{issue_html}</ul></div>
<div class="card"><h2>Program Gantt</h2>
<p class="note">Solid bar = 1-year build (NTP → first board), coloured by PM. Thin bar = long-lead orders placed before NTP.
Hatched = ramp-up to nameplate. Hover a bar for long-lead delivery dates.</p>{div['gantt']}</div>
<div class="card"><h2>PM workload</h2>
<p class="note">Weekly PM effort in FTE: each task's <code>pm_effort</code>, summed across the PM's mills.
Hover for the split by mill. The dashed line is capacity; dark segments are over capacity.</p>{div['workload']}</div>
<div class="card"><h2>One-mill template</h2>
<p class="note">From <code>template_mill.csv</code>. Dark outline = critical path to first board. [LL] = long-lead equipment.</p>
{div['template']}
<details><summary>Template as a table</summary>{tpl_tbl}</details></div>
<div class="grid2">
<div class="card"><h2>Capacity coming online</h2>{div['capacity']}</div>
<div class="card"><h2>Estimated annual production</h2>
<p class="note">Linear ramp from {cfg['template']['ramp_start_pct']:g}% at first board to 100% at nameplate.</p>{prod_tbl}</div>
</div>
<div class="card"><h2>Mills</h2>{mill_tbl}</div>
</main></body></html>"""
    # Plotly's bundle has one literal U+FFFD inside a regex; escape it so the file is clean UTF-8
    # text for hosts that reject raw replacement characters (the escape is equivalent in JS).
    path.write_text(doc.replace("\ufffd", "\\uFFFD"), encoding="utf-8")
