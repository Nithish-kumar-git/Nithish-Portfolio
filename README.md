# Nithish Kumar V — Portfolio

A static portfolio focused on AI application development and Python/backend engineering, with Generative AI, RAG, SQL, data analytics and full-stack work as supporting skills. It is built with semantic HTML, CSS, vanilla JavaScript and Vite, and deployed on Vercel.

## Interface

- **Type:** Mona Sans throughout, one self-hosted variable font (SIL Open Font
  License). Headings use its wider cut and body text its normal width.
- **Colour:** a pale studio-grey opening, near-black type and one deep teal, used behind
  the portrait and for the contact band. Each project has a deep stage colour behind its
  screenshots, which also opens its case study, and a pale ground around it. Both are
  set with `data-tone`. All colours are tokens at the top of `src/styles.css`. Light and
  dark themes follow the system, and the toggle remembers the visitor's choice.
- **Motion:** `src/reveal.js` raises content into place as it is scrolled to.
  Only content that starts below the fold is ever hidden, and never without
  JavaScript or with reduced motion. `src/main.js` blends the page colour from one
  project to the next; without it each project is a solid band. Scroll-linked effects and page-to-page
  transitions are progressive: older browsers simply show the page.

The education section reflects the verified record: MCA CGPA **8.97 / 10**
(2026), BCA CGPA **8.20 / 10** (2024), HSC **85.86%** (2021) and SSC **80.40%**
(2019). All Resume links open `public/Nithish_Kumar_V_Resume.pdf`.

## Projects and case studies

The homepage shows four main projects and two smaller ones. Each has its own page
at `/work/<project>/`: `finora`, `fwms`, `rag`, `chit`, `budget` or `upi`. The text
and galleries live in `src/studies.js`, `src/case-template.js` turns them into HTML,
and `vite.config.js` writes one static page per project at build time, with its own
title and link-preview image. Older `/case-study.html?project=` links redirect.

Every screenshot was captured on 24 December 2026 (UPI: 22 December) from the current code of each
project, running locally with fictional or synthetic data. How each one was made
is recorded in `docs/CASE_STUDY_AUDIT.md`. **Never publish a capture that shows
real people or real financial records**; both the institutional FWMS and the
signed-in Chit Fund app hold them.

[![Portfolio](https://img.shields.io/badge/Live_portfolio-Vercel-0EA5E9?logo=vercel)](https://nithish-portfolio-seven.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Nithish--kumar--git-181717?logo=github)](https://github.com/Nithish-kumar-git)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-nithishkumar246-0A66C2?logo=linkedin)](https://www.linkedin.com/in/nithishkumar246/)

## Featured work

### Faculty Workload Management System

FWMS is a faculty workload management system with a PostgreSQL-backed data model, REST APIs, and a five-pass allocation fallback strategy that progressively relaxes constraints to improve allocation feasibility. It includes workload reporting, Excel exports, and role-based access controls. The public recruiter demo uses synthetic, isolated data and is distinct from the institutional configuration.

- Public recruiter demo: <https://fwms-recruiter-demo.vercel.app/>
- Source: <https://github.com/Nithish-kumar-git/fwms-workload-system>
- Status: the separate recruiter-demo frontend is live against its dedicated synthetic backend. It remains distinct from the institutional application; no institutional adoption or production-readiness claim is made.

### Finora

**Your finances, clearly understood.** Finora is an interactive personal-finance portfolio demo covering expenses, budgets, assets, goals, reports and Gemini chat. The public site uses synthetic data. Personal browser data remains device-local because personal cloud synchronization is incomplete.

- Public demo: <https://scintillating-donut-a597ff.netlify.app/>
- Backend health/API host: <https://family-finance-tracker-pearl.vercel.app/health>
- Source: <https://github.com/Nithish-kumar-git/family-finance-tracker>

### Chit Fund Analytics

An authenticated personal chit-fund tracker that keeps source messages, expected calculations, reviewed discrepancies and recorded cash flow separate, with statements and exports. Human review is still required, and it is not production-ready financial software.

- Authenticated app: <https://chitfund-analytics.vercel.app/>
- Source: <https://github.com/Nithish-kumar-git/chitfund-analytics>

### Evidence-Grounded RAG

A supervised local React/FastAPI/PostgreSQL-pgvector/Gemini demonstration for synthetic PDF/TXT documents. Its evaluator supports mocks and an explicitly authorized live mode. Citation/quote integrity does not prove semantic entailment, and there is no public deployment.

- Source: <https://github.com/Nithish-kumar-git/evidence-grounded-rag>

### Home Budget

A browser-only income and expense tracker in plain HTML, CSS and JavaScript. Entries stay in local storage.

- App: <https://nithish-kumar-git.github.io/Expenses-tracker/>
- Source: <https://github.com/Nithish-kumar-git/Expenses-tracker>

### UPI Transaction Flow

A written requirements analysis of a UPI payment, with failure scenarios, requirements and test cases. It is a document, not software.

- Source: <https://github.com/Nithish-kumar-git/upi-transaction-flow-analysis>

## Local development

Requires Node.js and npm:

```sh
npm ci
npm run dev
```

Create a production build with:

```sh
npm run build
npm run preview
```

## Local visual QA

The repository includes a Playwright-based local QA runner. By default it first
confirms that the active runtime can make a loopback connection, then starts Vite on
`127.0.0.1:5173`, captures full-page desktop (1440px), tablet (768px) and mobile (390px)
screenshots under the ignored `artifacts/visual-qa/` directory, and checks image
loading, horizontal overflow, console/network failures, keyboard navigation,
dialog focus return, mouse/keyboard/touch project-rail controls, direct
case-study routes, gallery/lightbox behavior and reduced-motion handling. It writes
`artifacts/visual-qa/diagnostics.json` on both success and failure, including
the Vite child lifecycle, output and local-port checks.

After `npm ci`, install the development browser once in the project-local
Playwright location, then run the check:

```powershell
$env:PLAYWRIGHT_BROWSERS_PATH = '0'
npx playwright install chromium
npm run qa:visual
```

If the bundled Playwright Chromium closes during capture, use an installed local
Chrome executable explicitly rather than treating a partial run as a pass:

```powershell
$env:PORTFOLIO_BROWSER_EXECUTABLE = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
npm run qa:visual
```

When a restricted execution environment cannot create a loopback listener,
start the project-owned Vite process in the same local environment and make the
connection explicit. The runner will use it without replacing or stopping it:

```powershell
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
$env:PORTFOLIO_BROWSER_EXECUTABLE = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$env:PORTFOLIO_QA_BASE_URL = 'http://127.0.0.1:5173/'
npm run qa:visual
```

A normal local PowerShell run completed visual QA successfully. It captured and
reviewed the light-first redesign at 1440px and 390px, loaded all four genuine
images (including lazy-loaded project captures), found no horizontal overflow,
console errors, page errors or failed requests, and passed keyboard/dialog/menu
and reduced-motion checks. The runner strips ANSI color codes from Vite's ready
message, scrolls native lazy images into view before asserting their load state,
and saves partial results when a future run fails. Its ignored screenshot and
JSON artifacts remain the evidence for each run.

The 23 October 2026 project-showcase refinement used the explicit installed-Chrome
fallback to capture and review 1440px, 768px and 390px screenshots. It verifies
the contained FWMS dashboard presentation, the responsive project rail and the
single documented NPTEL credential without inventing a verification URL.

The detailed-case-study candidate was rendered and reviewed on 23 October 2026
using the same local Chrome fallback. Its four direct URLs loaded, all 13 genuine
gallery images loaded at their intrinsic 1920×1080 dimensions, and the FWMS,
Finora and Chit galleries passed next/previous, keyboard, thumbnail, lightbox
focus-return and mobile touch checks. The 390px FWMS gallery was corrected to
retain its 16:9 frame without clipping or an oversized image stage. RAG remains
text-flow-only by design. The run recorded no console errors, page errors or
failed requests; the resulting artifacts remain ignored under
`artifacts/visual-qa/`.

The case-study implementation was released from
`6ff5c31099cccd8f40fae76b8c023bad1f6bc2e0`. Vercel production deployment
`dpl_ELS4t7xPN4bEW18cAkrUDF2XUqpa` reached `READY` for that exact commit and
the production alias serves the homepage plus all four case-study URLs.

## Dependency security

The development-only Vite toolchain was updated to `vite@8.1.6` on 23 October
2026. Its patched dependency tree resolves `postcss@8.5.31`, `nanoid@3.3.20`
and `source-map-js@1.2.2`; `npm audit` reported zero vulnerabilities after a
clean `npm ci`, build and visual-QA run.

There are no runtime environment variables or automated test script in this repository. The content-only closeout uses the production build plus link/image checks.

## Deployment

The luxury refinement was released on 23 October 2026 from application commit
`3df3207be00732112601f649dc902f55d24d5a28`. Vercel deployment
`dpl_9F4dgySNFQ2be4fT96r75cDQuWAT` completed with status `READY`, targeted
production and served the exact Git commit. Read-only local and public smoke
checks confirmed the ivory/charcoal/bronze design, project screenshots,
responsive navigation, the BCA **8.20 / 10** portfolio value, and no observed
horizontal overflow or browser/network errors. The bundled resume was replaced
on 27 October 2026 with the finalized PDF at
`public/Nithish_Kumar_V_Resume.pdf`.

See [docs/PORTFOLIO_HANDOFF.md](docs/PORTFOLIO_HANDOFF.md) for repository state, validation evidence and the safe resumption boundary.
