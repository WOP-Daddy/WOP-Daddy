# Project management foundations

A self-contained, browser-based foundations course for project management: onboarding for people new to the field, a structured refresher for experienced practitioners, and a precursor to formal CAPM/PMP preparation. No build step and no server code: open `index.html` (or host the folder on any static host).

## What's inside

| Part | Contents |
|---|---|
| Tracks | New to project management, Refresher (takeaways + quizzes first, about 7 hours) and Heading to certification. The roadmap builds a week-by-week plan from a target date and weekly hours; a full newcomer pass is about 17 hours |
| 15 modules | Each opens with an "In 60 seconds" takeaways box and shows reading time per lesson. Topics: Orientation and PMI mindset, foundations, principles and performance domains, integration and change control, scope, schedule, cost and EVM, quality, team leadership, stakeholders and communication, risk, procurement, agile/hybrid, business environment and ethics, business analysis |
| Industry examples | Lessons, labs and many quiz scenarios use sawmill and timber projects: saw-line shutdowns, kiln and edger upgrades, greenfield mill builds, equipment contracts and lumber grading |
| Labs | Critical path calculator, three-point estimating, earned value simulator with drills, control chart reader, communication channels, probability-impact matrix, decision tree / EMV, FPIF and point of total assumption, sprint burndown and release forecast, plus classification and ordering drills |
| Assessment | 166 situational questions with explanations: module quizzes (practice or exam conditions), timed mock exams at PMP/CAPM pace, a 20-question diagnostic, domain readiness tracking and a missed-question log |
| Hover definitions | Key terms and acronyms in lesson text are underlined with a dotted line; hover, tab to or tap one to see its glossary definition and the module that teaches it. Each term is marked once per lesson; everyday words that are also terms (project, risk, quality…) are marked once, in their own module only |
| Study tools | 225 flashcards with Leitner spaced repetition, searchable glossary, formula sheet, per-module notes (highlight lesson text to add it), reflection prompts |
| Manager view | "Copy progress report" on the roadmap produces a plain-text summary (modules, quiz scores, domain strengths) a team member can paste into an email or chat |
| Export | Markdown study guide (including takeaways), CSV deck for Anki/Quizlet, backup/restore code for moving progress between browsers |

Progress is stored in the browser's `localStorage` under the key `pmbc.v1`.

## Branding

All branding lives in `js/brand.js`: course name, organization, logo (inline SVG or image file), extra Google Fonts and theme colour/font variables. Nothing else needs to change.

This copy is themed for TLM from the public tlm.com site: brand green `#1A5B2F`, charcoal `#202922`, sage `#DADAC8`, Inter with Roboto Mono labels, and the TLM logo mark. The comment at the top of `brand.js` explains how to return to the neutral look.

## Files

- `index.html`: shell and styles
- `js/brand.js`: branding settings
- `js/takeaways.js`: the 60-second takeaways for each module
- `js/content-1.js` … `js/content-3.js`: course content (modules, quizzes, terms, exam bank). Add a module by pushing another object onto `window.MODULES`.
- `js/labs.js`: interactive labs
- `js/app.js`: routing, progress, quizzes, flashcards, notebook and export

## Notes

Independent study material, not affiliated with or endorsed by PMI. Exam formats, eligibility rules and Exam Content Outlines change; confirm current details on pmi.org. PMP applicants need 35 documented contact hours from their education provider.
