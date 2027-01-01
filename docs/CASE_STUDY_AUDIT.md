# Case-study asset and evidence audit

Images last captured: 24 December 2026 (the UPI diagram on 22 December). The project notes further down date from
23 October 2026.

## Asset inventory

Every image is a capture of the project's own code at the commit shown, running
locally. No production system or real record was opened to make them. Files are in
`public/images/`, each with a 960-pixel `-960` copy. `-phone` files are the same
screen in the app's own phone layout, `-card` files are closer crops for the
homepage, and `og-` files are link previews made from them.

| Project | Source commit | Images | Data shown |
| --- | --- | --- | --- |
| FWMS | `fed73ba` | `fwms-preferences`, `fwms-allocation`, `fwms-reports`, `fwms-approval`, `fwms-dashboard` | Local PostgreSQL. All staff names, codes and emails were replaced with invented ones (tree and plant surnames, `DEMO01` codes) before capture. Allocations come from running the real engine. The demo-mode banner was dismissed with its own close button. |
| Finora | `83680aa` | `finora-dashboard`, `finora-entry`, `finora-budgets`, `finora-wealth`, `finora-plan`, `finora-report`, `finora-assistant`, `finora-assistant-panel` | Captured 1 January 2027. The app's built-in fictional household. The assistant is shown before any question is asked, so no answer is staged. |
| Chit Fund Analytics | `43c10ac` | `chit-dashboard`, `chit-summary`, `chit-rounds`, `chit-verification` | Three invented chits served by a local stand-in for Supabase. Amounts follow the app's own formula. |
| Evidence-Grounded RAG | `f3800c7` | `rag-answer`, `rag-abstention` | The hosted demo's interface and fictional sample documents. The page ran locally and replayed the answers, quotes and scores that the hosted demo returned with live Gemini on 25 December 2026. |
| Home Budget | `c145c55` | `budget-overview`, `budget-history`, `budget-tools` | Invented entries in local storage. |
| UPI Transaction Flow | `7aa5211` | `upi-sequence` | The Mermaid diagram from the study's README, rendered in the site's colours. |

## Evidence-backed project details

- **FWMS:** the accessible source records a React/TypeScript/Vite frontend,
  FastAPI backend and PostgreSQL persistence. The portfolio’s public link is the
  separate synthetic-data recruiter demo, not the institutional deployment.
  The project documentation records role-based workflow, preference collection,
  workload allocation and Excel export; the public case study does not assert
  institutional adoption or production readiness.
- **Finora:** React/Vite frontend, FastAPI and Gemini for the demo assistant.
  The demo is a fictional household kept in the browser. The signed-in side
  shares records with Life Calendar, has no assistant and no public
  registration. The assistant has a server-owned example and is not a
  personal-data upload path. The older PostgreSQL household API is still in the
  repository but this frontend does not use it.
- **Chit Fund Analytics:** the accessible repository and screenshots support an
  authenticated review workflow for messages, expected calculations,
  discrepancies and cash-flow records. It must be described as
  review-assisted portfolio software, not authoritative financial software.
- **Evidence-Grounded RAG:** public demo at
  <https://evidence-grounded-rag-liard.vercel.app/>, checked with live Gemini and
  pgvector on 25 December 2026: sample questions, abstention, and PDF and TXT
  uploads. The portfolio must not claim an evaluation score or production
  readiness.

## Certification evidence

`public/Nithish_Kumar_V_Resume.pdf` records **Cloud Computing
Fundamentals — NPTEL (2025)**. No separate certificate file, credential ID,
score, issue date or public verification URL is present in this checkout. The
portfolio may show only the documented credential and this limitation. Earlier
historical portfolio claims for other certificates are not restored.

## Implementation decisions

1. Keep the homepage project cards concise and link their notes to direct,
   shareable case-study URLs.
2. Use only the inventory above; show them uncropped in the detailed
   desktop gallery at the captures' own 16:10 shape. On phones the stage shows the
   top of the phone capture, and enlarging it shows the whole capture.
3. Give each gallery explicit captions, a note on where its data came from,
   thumbnail navigation, keyboard controls, touch-friendly targets and an
   accessible lightbox.
4. Record availability gaps rather than filling them with stock or generated
   imagery.
