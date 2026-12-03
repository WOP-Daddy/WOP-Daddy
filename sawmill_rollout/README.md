# Greenfield Sawmill Rollout Model

Models a rollout of 10 greenfield sawmills (45 MMBF/yr each) by 2030. It takes a
one-mill template schedule, runs a critical-path calculation on it, staggers
copies across the mills, assigns each mill to a project manager, and produces an
interactive HTML report.

```bash
pip install -r requirements.txt
python rollout.py                         # writes output/report.html + CSVs
```

Open `output/report.html` in any browser. It is a single self-contained file
that works offline and can be emailed.

## What you edit

| File | What it controls |
|---|---|
| `template_mill.csv` | The one-mill schedule: tasks, durations, dependencies, long-lead flags, PM effort |
| `mills.csv` | The mills: name, location, capacity, optional pinned PM, optional fixed NTP date |
| `program.toml` | First NTP date, stagger, deadline, PM names and capacity, assignment method, ramp-up |

### `template_mill.csv` columns

| Column | Meaning |
|---|---|
| `task_id` | Unique ID, e.g. `T05` |
| `phase` | Groups tasks. Colours follow the order in which phases first appear |
| `task` | Name shown on the charts |
| `duration_wk` | Weeks. Use `0` for a milestone |
| `depends_on` | Predecessor IDs separated by `;`. Finish-to-start |
| `lag_wk` | Weeks after the predecessors finish. **A negative lag means earlier**: `T09` has no predecessor except NTP and a lag of `-20`, so it is ordered 20 weeks before NTP |
| `long_lead` | `Y` marks long-lead equipment. These are listed in the Gantt hover and flagged in the checks |
| `pm_effort` | The share of one PM's time (FTE) this task needs while it runs. These add up to the workload chart |
| `notes` | Free text, shown on hover |

`program.toml` → `build_complete_task` names the milestone that ends the build
(first board). `ramp_task` names the ramp-up task that comes after it. The tool
warns if the build runs past `target_build_weeks`.

### Trying scenarios

```bash
python rollout.py --stagger-months 4          # wider stagger, less PM overlap, no buffer
python rollout.py --first-ntp 2027-03-01
python rollout.py --assignment balance        # least-loaded PM instead of round-robin
python rollout.py --out output/scenario_b     # keep the default run's outputs
```

In `mills.csv`, put a name in the `pm` column to pin that mill to a PM, or a
date in `ntp_override` to fix that mill's start date. Everything else is
assigned around them.

## Outputs (`output/`)

- `report.html`: headline numbers, checks, program Gantt, PM workload, the
  one-mill template Gantt with its critical path, capacity coming online,
  annual production, and a table of mills
- `schedule.csv`: every task for every mill, with dates, critical flag and float
- `mill_summary.csv`: first commitment, NTP, first board and nameplate date for each mill
- `pm_workload.csv`: weekly FTE for each PM

## Model assumptions

- "1-year build" means NTP to first board. Land, the air permit and financing
  are assumed done before NTP.
- Dependencies are finish-to-start plus lag. Each mill's NTP is snapped to a Monday.
- Ramp-up is linear, from `ramp_start_pct` at first board to 100% at nameplate.
- The default template durations are planning placeholders. Replace them with
  vendor quotes. Transformer and switchgear lead times in particular have
  recently run 52–100+ weeks.

## Tests

```bash
python -m pytest -q tests
```
