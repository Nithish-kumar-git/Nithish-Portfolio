![Nithish Kumar V, portfolio](docs/images/header.jpg)

# Portfolio

The source of **[nithish-portfolio-seven.vercel.app](https://nithish-portfolio-seven.vercel.app/)**: my projects, a case study for each, and my resume. It is a static site in plain HTML, CSS and JavaScript, built with Vite and hosted on Vercel.

[Site](https://nithish-portfolio-seven.vercel.app/) · [Project handoff](docs/PORTFOLIO_HANDOFF.md) · [Changelog](CHANGELOG.md) · [GitHub profile](https://github.com/Nithish-kumar-git) · [LinkedIn](https://www.linkedin.com/in/nithishkumar246/)

## Projects on the site

| Project | Case study | Try it | Source |
|---|---|---|---|
| Finora | [Read](https://nithish-portfolio-seven.vercel.app/work/finora/) | [Live demo](https://scintillating-donut-a597ff.netlify.app/) | [family-finance-tracker](https://github.com/Nithish-kumar-git/family-finance-tracker) |
| Faculty Workload Management System | [Read](https://nithish-portfolio-seven.vercel.app/work/fwms/) | [Synthetic demo](https://fwms-recruiter-demo.vercel.app/) | [fwms-workload-system](https://github.com/Nithish-kumar-git/fwms-workload-system) |
| Evidence-Grounded RAG | [Read](https://nithish-portfolio-seven.vercel.app/work/rag/) | [Live demo](https://evidence-grounded-rag-liard.vercel.app/) | [evidence-grounded-rag](https://github.com/Nithish-kumar-git/evidence-grounded-rag) |
| Chit Fund Analytics | [Read](https://nithish-portfolio-seven.vercel.app/work/chit/) | [App, sign-in required](https://chitfund-analytics.vercel.app/) | [chitfund-analytics](https://github.com/Nithish-kumar-git/chitfund-analytics) |
| Home Budget | [Read](https://nithish-portfolio-seven.vercel.app/work/budget/) | [Open the app](https://nithish-kumar-git.github.io/Expenses-tracker/) | [Expenses-tracker](https://github.com/Nithish-kumar-git/Expenses-tracker) |
| UPI Transaction Flow | [Read](https://nithish-portfolio-seven.vercel.app/work/upi/) | A document | [upi-transaction-flow-analysis](https://github.com/Nithish-kumar-git/upi-transaction-flow-analysis) |

## How it is built

- **Pages:** case-study text and galleries live in `src/studies.js`. `src/case-template.js` turns them into HTML, and `vite.config.js` writes one static page per project with its own title and link preview. Older `/case-study.html?project=` links redirect.
- **Type:** Newsreader for headings and Mona Sans for text, both self-hosted under the SIL Open Font License.
- **Colour:** ecru, navy and grey, defined as tokens at the top of `src/styles.css`. Light and dark follow the system, and the toggle remembers the visitor's choice.
- **Motion:** `src/reveal.js` raises content into place on scroll. Nothing is hidden without JavaScript or with reduced motion.

## Run it

Requires Node.js and npm. There are no environment variables.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

## Visual checks

`npm run qa:visual` opens the site in a real browser at 1440, 768 and 390 pixels wide. It takes screenshots and checks images, overflow, console errors, keyboard use, the galleries and reduced motion. Results go to `artifacts/visual-qa/`, which Git ignores.

Install the browser once, or point the runner at an installed Chrome:

```powershell
$env:PLAYWRIGHT_BROWSERS_PATH = '0'
npx playwright install chromium

# or
$env:PORTFOLIO_BROWSER_EXECUTABLE = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
npm run qa:visual
```

To check a server that is already running, set `PORTFOLIO_QA_BASE_URL` to its address.

## Editing content

- **Pictures must use fictional or synthetic data.** The institutional FWMS and the signed-in Chit Fund app hold real records, so never publish a capture of either. [docs/CASE_STUDY_AUDIT.md](docs/CASE_STUDY_AUDIT.md) records how each picture was made.
- **Claims must match the project's repository**, including its limits.
- **Resume:** every link opens `public/Nithish_Kumar_V_Resume.pdf`. Replace that file to update it.

A push to `main` publishes the site, so check the Vercel preview first.
