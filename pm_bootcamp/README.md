# PM certification boot camp (CAPM / PMP)

A self-contained, browser-based boot camp for the PMI certification track. No build step and no server code: open `index.html` (or host the folder on any static host).

## What's inside

| Part | Contents |
|---|---|
| 15 modules | Orientation and PMI mindset, foundations, principles and performance domains, integration and change control, scope, schedule, cost and EVM, quality, team leadership, stakeholders and communication, risk, procurement, agile/hybrid, business environment and ethics, business analysis |
| Labs | Critical path calculator, three-point estimating, earned value simulator with drills, control chart reader, communication channels, probability-impact matrix, decision tree / EMV, FPIF and point of total assumption, sprint burndown and release forecast, plus classification and ordering drills |
| Assessment | 166 situational questions with explanations: module quizzes (practice or exam conditions), timed mock exams at PMP/CAPM pace, a 20-question diagnostic, domain readiness tracking and a missed-question log |
| Study tools | 225 flashcards with Leitner spaced repetition, searchable glossary, formula sheet, per-module notes (highlight lesson text to add it), reflection prompts |
| Export | Markdown study guide, CSV deck for Anki/Quizlet, backup/restore code for moving progress between browsers |

Progress is stored in the browser's `localStorage` under the key `pmbc.v1`.

## Files

- `index.html`: shell and styles
- `js/content-1.js` … `js/content-3.js`: course content (modules, quizzes, terms, exam bank). Add a module by pushing another object onto `window.MODULES`.
- `js/labs.js`: interactive labs
- `js/app.js`: routing, progress, quizzes, flashcards, notebook and export

## Notes

Independent study material, not affiliated with or endorsed by PMI. Exam formats, eligibility rules and Exam Content Outlines change; confirm current details on pmi.org. PMP applicants need 35 documented contact hours from their education provider.
