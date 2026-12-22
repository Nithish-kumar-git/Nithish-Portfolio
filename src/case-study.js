import './styles.css';
import './case-study.css';
import './theme.js';
import { revealOnScroll } from './reveal.js';

const github = 'https://github.com/Nithish-kumar-git';

const studies = {
  fwms: {
    name: 'Faculty Workload Management System',
    status: 'Live demo with synthetic data',
    tone: 'live',
    overview: 'A web application that replaces spreadsheet tracking of faculty teaching workload. Faculty rank the subjects they want to teach, an allocation engine assigns subjects within workload norms, and the head of department reviews the result.',
    audience: 'Faculty, timetable coordinators and heads of department who need to move from subject preferences to an approved workload with clear roles and records.',
    gallery: [
      { file: 'fwms-preferences', alt: 'FWMS preferences page with five ranked subjects submitted', caption: 'Subject preferences, ranked one to five.' },
      { file: 'fwms-allocation', alt: 'FWMS allocation review listing fictional faculty and their assigned subjects', caption: 'Allocation review, where any assignment can be overridden.' },
      { file: 'fwms-reports', alt: 'FWMS reports with teaching hours for each faculty member and export buttons', caption: 'Workload reports, with Excel and PDF export.' },
      { file: 'fwms-dashboard', alt: 'FWMS head of department dashboard with links to each task', caption: 'Head of department dashboard.' },
    ],
    galleryNote: 'Captured from the current code with fictional faculty names.',
    features: ['Faculty submit up to five ranked subject preferences while a preference window is open.', 'The allocation engine handles first preferences first, then the rest, then a five-pass fallback that relaxes one constraint at a time.', 'Workload norms by designation: Professor 12 hours, Associate Professor 14, Assistant Professor 16.', 'Coordinators and the HOD can review, override and freeze an allocation.', 'Workload reports with Excel and PDF export, plus a three-page Power BI dashboard.'],
    stack: ['React 19', 'TypeScript', 'Vite', 'FastAPI', 'PostgreSQL', 'Docker'],
    architecture: 'A React and TypeScript client talks to a FastAPI backend with PostgreSQL behind it. Institutional sign-in uses Google OAuth and a signed token. The public demo is a separate deployment with its own backend and synthetic data.',
    decisions: ['Keep the public demo isolated from the institutional environment.', 'Check roles on the server, not only in the interface.', 'Relax allocation constraints in a fixed order, so an unusual assignment can be explained.'],
    testing: 'The repository has a pytest suite covering health checks, sign-in, authorization and selected workflows. It is project evidence, not a new institutional test run.',
    limits: 'The demo uses synthetic data and its backend can take about 30 seconds to wake up. It does not establish institutional adoption or data quality.',
    links: [{ label: 'Open live demo', href: 'https://fwms-recruiter-demo.vercel.app/' }, { label: 'View source', href: `${github}/fwms-workload-system` }],
  },
  finora: {
    name: 'Finora',
    status: 'Live demo, edits stay in your browser',
    tone: 'live',
    overview: 'A household finance tracker for expenses, budgets, assets, goals and monthly reports. The public demo opens a fictional household without sign-in, so every screen can be explored safely.',
    audience: 'A portfolio demonstration of household finance workflows, intended for recruiters and technical reviewers rather than real record-keeping.',
    gallery: [
      { file: 'finora-dashboard', alt: 'Finora dashboard for a fictional household with net worth, income, spending and budgets', caption: 'Dashboard for the fictional demo household.' },
      { file: 'finora-expenses', alt: 'Finora expense entry form with categories and recent expenses', caption: 'Adding an expense, with recent entries alongside.' },
      { file: 'finora-budgets', alt: 'Finora monthly budget with progress for each category', caption: 'Monthly budget, category by category.' },
      { file: 'finora-assets', alt: 'Finora assets page showing a sample fixed deposit', caption: 'Assets, from fixed deposits to gold.' },
      { file: 'finora-goals', alt: 'Finora milestones page with one upcoming savings goal', caption: 'Goals and upcoming milestones.' },
      { file: 'finora-report', alt: 'Finora monthly report with income, expenses and net flow', caption: 'Monthly report.' },
    ],
    galleryNote: 'Captured from the current code with its built-in synthetic household.',
    features: ['Expenses, budgets, assets, goals, employment tracking and monthly reports.', 'A synthetic household that opens without an account.', 'Demo edits that stay in the browser, with a way to reset them.', 'A Gemini chat assistant that works from fixed fictional context in the demo, not from what you type into your records.'],
    stack: ['React 18', 'Vite', 'Zustand', 'Recharts', 'FastAPI', 'PostgreSQL', 'Gemini'],
    architecture: 'The public route opens a React demo workspace whose records live in their own browser storage. The demo assistant calls a FastAPI endpoint with a fixed fictional context. A separately guarded API exists for a personal workspace.',
    decisions: ['Make the public demo synthetic by default rather than exposing personal records.', 'Keep demo edits local to the browser.', 'Do not suggest cloud sync across devices, because that flow is not finished.'],
    testing: 'The latest recorded full runs passed 189 frontend and 95 backend tests. They use synthetic records and mocks, not a live database.',
    limits: 'Personal cloud sync is not connected. Do not enter private information into the public demo or its chat.',
    links: [{ label: 'Open live demo', href: 'https://scintillating-donut-a597ff.netlify.app/' }, { label: 'View source', href: `${github}/family-finance-tracker` }],
  },
  chit: {
    name: 'Chit Fund Analytics',
    status: 'Live app, sign-in and human review required',
    tone: 'caution',
    overview: 'A signed-in tracker for chit-fund auction rounds. It calculates what each instalment should have been, records what was actually paid, and keeps the two apart until a person has checked them.',
    audience: 'Someone following their own chit funds who wants to check each round against the formula before trusting the totals.',
    gallery: [
      { file: 'chit-dashboard', alt: 'Chit Fund Analytics overview with three fictional sample chits', caption: 'Financial overview across all chits.' },
      { file: 'chit-summary', alt: 'Chit Fund Analytics progress summary with savings and cash flow for a sample chit', caption: 'Progress, savings and cash flow for one chit.' },
      { file: 'chit-rounds', alt: 'Chit Fund Analytics auction history with expected and recorded payments for each round', caption: 'Auction history, with expected and recorded payments.' },
      { file: 'chit-verification', alt: 'Chit Fund Analytics verification page comparing source values with the calculated payment', caption: 'Verification, comparing source values with the formula.' },
    ],
    galleryNote: 'Captured from the current code. Every name, date and amount is fictional.',
    features: ['Records auction rounds and keeps the original source message for each one.', 'Calculates the expected payment, and flags a round that does not match.', 'An append-only ledger: mistakes are corrected with a new entry, never by editing history.', 'Shows a final return only once a chit is complete and its cash flow is verified.', 'Excel, printable statement and Markdown audit exports.'],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    architecture: 'Next.js server actions talk to Supabase Auth and PostgreSQL, where row-level security limits each record to its owner. Money is calculated with exact decimal arithmetic rather than floating point.',
    decisions: ['Keep source, expected and recorded values distinct.', 'Protect against double submission with idempotency keys.', 'Hold back the final return until the data behind it has been verified.'],
    testing: 'The latest recorded run passed 502 automated tests, with 17 placeholder integration tests skipped. That checks the code, not anyone’s financial records.',
    limits: 'Human review remains required. This is not production-ready financial software and should not be used as an authoritative record.',
    links: [{ label: 'Open live app', href: 'https://chitfund-analytics.vercel.app/' }, { label: 'View source', href: `${github}/chitfund-analytics` }],
  },
  rag: {
    name: 'Evidence-Grounded RAG',
    status: 'Local demo, no public deployment',
    overview: 'Ask questions about PDF or TXT documents and get answers with the exact passages behind them. When the documents do not contain enough evidence, it declines to answer.',
    audience: 'A reviewer who wants to inspect the evidence returned with an answer, and to see what happens when a question has no support.',
    flow: [['Document', 'PDF or TXT, split into passages'], ['Retrieved evidence', 'Source and quote, open to inspection'], ['Grounded answer', 'Or an abstention when support is missing']],
    gallery: [
      { file: 'rag-answer', alt: 'Evidence-Grounded RAG answer about a synthetic travel policy with its cited passage open', caption: 'An answer with its cited passage open.' },
      { file: 'rag-abstention', alt: 'Evidence-Grounded RAG reporting insufficient evidence for an unsupported question', caption: 'An unsupported question gets no answer.' },
    ],
    galleryNote: 'The real interface with synthetic documents and an offline test model, not live Gemini output.',
    features: ['PDF and TXT upload with strict size, page and time limits.', 'Answers that cite the exact passage they rest on, with each quote checked against its source.', 'An explicit “insufficient evidence” result when support is missing.', 'Documents scoped to their owner, enforced with row-level security.'],
    stack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'pgvector', 'Gemini'],
    architecture: 'Documents are split into passages, embedded and stored in PostgreSQL with pgvector. The closest passages go to Gemini, and the answer is returned only if its citations match the source text. PDFs are parsed in a separate process with time and memory limits.',
    decisions: ['Treat uploaded files as untrusted input.', 'Show the retrieved support rather than implying an answer is reliable.', 'Prefer declining over guessing.'],
    testing: '77 backend and 10 frontend tests run offline, with network and database access blocked. They do not measure the quality of live model answers.',
    limits: 'There is no public deployment. A fresh end-to-end run of this version with live Gemini and pgvector is still pending.',
    links: [{ label: 'View source', href: `${github}/evidence-grounded-rag` }],
  },
  budget: {
    name: 'Home Budget',
    status: 'Live, private to your browser',
    tone: 'live',
    overview: 'A small income and expense tracker that runs entirely in the browser. There is no account, no server and nothing to install.',
    audience: 'Anyone who wants a quick view of a month’s income and spending without handing the numbers to a service.',
    gallery: [
      { file: 'budget-overview', alt: 'Home Budget overview with sample monthly totals, an entry form and spending by category', caption: 'A month at a glance, with spending by category.' },
      { file: 'budget-history', alt: 'Home Budget history listing sample entries with search and filter', caption: 'History, with search and filter.' },
      { file: 'budget-tools', alt: 'Home Budget tools page with a password generator, currency choice and CSV download', caption: 'Tools: password generator, currency and CSV download.' },
    ],
    galleryNote: 'Captured from the current code with sample entries.',
    features: ['Income and expenses with a category and date, totalled by month or all time.', 'Spending by category.', 'Search and filter, with undo after a delete.', 'CSV download of every entry.', 'A password generator that uses the browser’s cryptographic random source.'],
    stack: ['HTML', 'CSS', 'JavaScript'],
    architecture: 'Plain HTML, CSS and JavaScript with no build step. The calculations sit in their own file, separate from the page, and entries are kept in the browser’s local storage.',
    decisions: ['Use no framework, because the page does not need one.', 'Keep calculations apart from the interface so they can be tested alone.', 'Say plainly that a profile name is not a login.'],
    testing: 'The calculations are covered by automated tests that run on Node without a browser.',
    limits: 'Anyone using the same browser profile can open the entries, and clearing browser data deletes them. Download a CSV to keep a copy.',
    links: [{ label: 'Open live app', href: 'https://nithish-kumar-git.github.io/Expenses-tracker/' }, { label: 'View source', href: `${github}/Expenses-tracker` }],
  },
  upi: {
    name: 'UPI Transaction Flow',
    status: 'Requirements analysis, written study',
    overview: 'A requirements study of India’s Unified Payments Interface. It follows a payment from the first tap to the final SMS, then asks what happens when each part fails.',
    audience: 'Teams who need the behaviour of a payment system written down clearly before anyone designs or builds against it.',
    gallery: [
      { file: 'upi-sequence', alt: 'Sequence diagram of a UPI payment between payer, UPI app, NPCI switch, payer’s bank, payee’s bank and payee', caption: 'The payment sequence, with its failure branches.', height: 1330 },
    ],
    galleryNote: 'Drawn from the diagram in the study.',
    featuresTitle: 'What it covers',
    features: ['Seven actors and a 21-step flow in four phases.', 'Seven failure scenarios, each with its trigger, resolution and whether a retry is safe.', 'Twelve functional and five non-functional requirements.', 'Three use cases and twelve test cases.', 'Fifteen questions to settle before design starts.'],
    stackTitle: 'Methods',
    stack: ['Process mapping', 'Failure analysis', 'Use cases', 'Requirements', 'Test cases'],
    architectureTitle: 'The failure that matters most',
    architecture: 'If the network drops after the payer’s bank has debited the account but before the app hears back, the payment is pending, not failed. Retrying then risks paying twice, so the study requires a clear “do not retry” warning and an automatic reversal.',
    decisionsTitle: 'Analysis decisions',
    decisions: ['Judge every failure by one question first: is money at risk?', 'Record whether a retry is safe for each scenario.', 'Write test cases alongside the requirements.'],
    testingTitle: 'Test cases',
    testing: 'The twelve test cases are written for a system to be checked against. Nothing was run, because this is a document and not software.',
    limits: 'It is a case study, not an official specification. Limits and timeouts change, so check current NPCI rules before relying on a figure.',
    links: [{ label: 'Read the study', href: `${github}/upi-transaction-flow-analysis` }],
  },
};

const requestedProject = new URLSearchParams(window.location.search).get('project');
const projectKey = Object.hasOwn(studies, requestedProject) ? requestedProject : 'fwms';
const project = studies[projectKey];
const main = document.querySelector('#main-content');
const studyKeys = Object.keys(studies);
const currentIndex = studyKeys.indexOf(projectKey);
const previous = studyKeys[(currentIndex + studyKeys.length - 1) % studyKeys.length];
const next = studyKeys[(currentIndex + 1) % studyKeys.length];

const externalLink = ({ label, href }, index) => `<a class="button ${index === 0 ? 'button--primary' : 'button--outline'}" href="${href}" target="_blank" rel="noopener">${label}</a>`;
const list = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;

const full = ({ file }) => `/images/${file}.webp`;
const small = ({ file }) => `/images/${file}-960.webp`;
const count = project.gallery.length;
const arrow = '<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>';

const flowMarkup = project.flow ? `
  <section class="case-flow-section" aria-labelledby="workflow-title">
    <h2 id="workflow-title">How an answer is built</h2>
    <ol class="case-flow">${project.flow.map(([title, detail]) => `<li><strong>${title}</strong><span>${detail}</span></li>`).join('')}</ol>
  </section>` : '';

const galleryMarkup = `
  <section class="case-gallery" data-gallery tabindex="0" aria-roledescription="carousel" aria-label="${project.name} images">
    <div class="case-gallery__stage case-gallery__stage--${projectKey}">
      <button class="case-gallery__image-button" type="button" data-enlarge aria-label="Enlarge current image"><img data-gallery-image src="${full(project.gallery[0])}" alt="${project.gallery[0].alt}" width="1920" height="${project.gallery[0].height ?? 1080}" fetchpriority="high" /></button>
    </div>
    <div class="case-gallery__bar">
      <p aria-live="polite"><span data-gallery-caption>${project.gallery[0].caption}</span>${count > 1 ? ` <span class="case-gallery__counter" data-gallery-counter>1 / ${count}</span>` : ''}</p>
      ${count > 1 ? '<div class="case-gallery__controls"><button class="icon-button" type="button" data-gallery-previous aria-label="Show previous screenshot"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg></button><button class="icon-button" type="button" data-gallery-next aria-label="Show next screenshot"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button></div>' : ''}
    </div>
    <p class="case-gallery__note">${project.galleryNote}</p>
    ${count > 1 ? `<div class="case-gallery__thumbs" role="group" aria-label="Choose a screenshot">${project.gallery.map((image, index) => `<button type="button" aria-label="Show screenshot ${index + 1}: ${image.caption}" aria-current="${index === 0}" data-gallery-thumb="${index}"><img src="${small(image)}" alt="" width="192" height="108" loading="lazy" /></button>`).join('')}</div>` : ''}
  </section>`;

main.innerHTML = `
  <article class="case-study shell">
    <header class="case-hero">
      <div><p class="status ${project.tone ? `status--${project.tone}` : ''}">${project.status}</p><h1>${project.name}</h1></div>
      <div class="case-hero__intro"><p>${project.overview}</p><div class="case-hero__actions">${project.links.map(externalLink).join('')}</div></div>
    </header>
    ${galleryMarkup}
    ${flowMarkup}
    <div class="case-details">
      <section><h2>${project.featuresTitle ?? 'What it does'}</h2>${list(project.features)}</section>
      <section><h2>Who it is for</h2><p>${project.audience}</p><h3>${project.stackTitle ?? 'Built with'}</h3><ul class="tag-list">${project.stack.map((item) => `<li>${item}</li>`).join('')}</ul></section>
      <section><h2>${project.architectureTitle ?? 'Architecture'}</h2><p>${project.architecture}</p></section>
      <section><h2>${project.decisionsTitle ?? 'Engineering decisions'}</h2>${list(project.decisions)}</section>
    </div>
    <div class="case-evidence">
      <section><h2>${project.testingTitle ?? 'Testing'}</h2><p>${project.testing}</p></section>
      <section><h2>Scope and limits</h2><p>${project.limits}</p></section>
    </div>
    <nav class="case-pagination" aria-label="Browse case studies"><a href="/case-study.html?project=${previous}"><span>Previous project</span>${studies[previous].name}</a><a href="/case-study.html?project=${next}"><span>Next project</span><b>${studies[next].name}${arrow}</b></a></nav>
  </article>`;

document.title = `${project.name} case study — Nithish Kumar V`;

revealOnScroll('.case-flow-section h2, .case-flow li, .case-details > section, .case-evidence, .case-pagination a');

const gallery = document.querySelector('[data-gallery]');
const lightbox = document.querySelector('[data-lightbox]');
let activeImage = 0;
let touchStartX = null;
let swiped = false;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function showInLightbox() {
  const image = project.gallery[activeImage];
  const target = lightbox.querySelector('[data-lightbox-image]');
  target.src = full(image);
  target.alt = image.alt;
  lightbox.querySelector('[data-lightbox-caption]').textContent = image.caption;
}

function updateGallery(nextIndex, shouldFocus = false) {
  if (count < 2) return;
  const direction = Math.sign(nextIndex - activeImage);
  activeImage = (nextIndex + count) % count;
  const image = project.gallery[activeImage];
  const stageImage = gallery.querySelector('[data-gallery-image]');
  const caption = gallery.querySelector('[data-gallery-caption]');
  stageImage.src = full(image);
  stageImage.alt = image.alt;
  caption.textContent = image.caption;
  if (direction && !reducedMotion.matches) {
    const timing = { duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)' };
    stageImage.animate([{ opacity: 0, transform: `translateX(${direction * 36}px)` }, { opacity: 1, transform: 'none' }], timing);
    caption.animate([{ opacity: 0 }, { opacity: 1 }], timing);
  }
  if (lightbox.open) showInLightbox();
  gallery.querySelector('[data-gallery-counter]').textContent = `${activeImage + 1} / ${count}`;
  gallery.querySelectorAll('[data-gallery-thumb]').forEach((thumb, index) => {
    const selected = index === activeImage;
    thumb.setAttribute('aria-current', String(selected));
    if (selected && shouldFocus) thumb.focus();
  });
}

gallery?.querySelector('[data-gallery-previous]')?.addEventListener('click', () => updateGallery(activeImage - 1));
gallery?.querySelector('[data-gallery-next]')?.addEventListener('click', () => updateGallery(activeImage + 1));
gallery?.querySelectorAll('[data-gallery-thumb]').forEach((thumb) => thumb.addEventListener('click', () => updateGallery(Number(thumb.dataset.galleryThumb), true)));
gallery?.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') { event.preventDefault(); updateGallery(activeImage - 1); }
  if (event.key === 'ArrowRight') { event.preventDefault(); updateGallery(activeImage + 1); }
});
gallery?.addEventListener('pointerdown', (event) => { touchStartX = event.clientX; swiped = false; });
gallery?.addEventListener('pointerup', (event) => {
  if (touchStartX === null) return;
  const distance = event.clientX - touchStartX;
  if (Math.abs(distance) > 42) {
    swiped = true;
    updateGallery(activeImage + (distance < 0 ? 1 : -1));
  }
  touchStartX = null;
});

gallery?.querySelector('[data-enlarge]')?.addEventListener('click', () => {
  // A swipe that ends on the image also fires a click; only a real click enlarges it.
  if (swiped) { swiped = false; return; }
  showInLightbox();
  lightbox.showModal();
});
lightbox?.querySelector('[data-close-lightbox]')?.addEventListener('click', () => lightbox.close());
lightbox?.addEventListener('click', (event) => { if (event.target === lightbox) lightbox.close(); });
lightbox?.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') { event.preventDefault(); updateGallery(activeImage - 1); }
  if (event.key === 'ArrowRight') { event.preventDefault(); updateGallery(activeImage + 1); }
});
