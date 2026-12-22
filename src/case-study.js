import './styles.css';
import './case-study.css';
import './theme.js';

const sourceLinks = {
  fwms: 'https://github.com/Nithish-kumar-git/fwms-workload-system',
  finora: 'https://github.com/Nithish-kumar-git/family-finance-tracker',
  chit: 'https://github.com/Nithish-kumar-git/chitfund-analytics',
  rag: 'https://github.com/Nithish-kumar-git/evidence-grounded-rag',
};

const studies = {
  fwms: {
    name: 'Faculty Workload Management System',
    status: 'Live demo with synthetic data',
    overview: 'A role-based workflow for collecting faculty preferences, setting up an academic cycle and reviewing workload allocation. The public recruiter path is an isolated synthetic-data demo, deliberately separate from the institutional application.',
    audience: 'Designed for faculty, timetable coordinators and HOD-level reviewers who need to move from preference collection to workload review with clear roles and records.',
    gallery: [
      { src: '/images/dashboard.webp', alt: 'FWMS HOD dashboard with workload management options', caption: 'HOD dashboard in the recruiter demo.' },
      { src: '/images/preferences.webp', alt: 'FWMS subject preference screen', caption: 'Subject preferences, as faculty see them.' },
      { src: '/images/workload.webp', alt: 'FWMS workload allocation screen', caption: 'Workload allocation.' },
      { src: '/images/login.webp', alt: 'FWMS recruiter demo login screen', caption: 'Recruiter demo sign-in, with synthetic data.' },
    ],
    features: ['Role-based application flow for faculty, coordinator and HOD review.', 'Subject preference collection and semester/cycle context.', 'A five-pass allocation fallback that progressively relaxes constraints to improve allocation feasibility.', 'Workload reporting and Excel exports.', 'A separate recruiter demo that keeps public exploration on synthetic data.'],
    stack: ['React', 'TypeScript', 'Vite', 'FastAPI', 'PostgreSQL', 'Docker'],
    architecture: 'The source separates a React/TypeScript client, FastAPI routes and PostgreSQL persistence. The public recruiter demo is a distinct deployment path; it is not evidence of institutional data or adoption.',
    decisions: ['Keep the recruiter experience isolated from the institutional environment.', 'Use role boundaries to make preference and allocation responsibilities reviewable.', 'Present the public app as a demonstration, not an institutional-production claim.'],
    testing: 'The source repository documents pytest coverage for health, demo login, authentication/authorization and selected workflow paths. This case study does not present a new institutional or production test run.',
    limits: 'The portfolio demo uses synthetic data. Its presence does not establish institutional deployment, data quality or production readiness.',
    links: [{ label: 'Open recruiter demo', href: 'https://fwms-recruiter-demo.vercel.app/' }, { label: 'View source', href: sourceLinks.fwms }],
  },
  finora: {
    name: 'Finora',
    status: 'Live demo, edits stay in your browser',
    overview: 'A financial-tracking interface for a fictional household, covering expenses, budgets, assets, goals, reports and an assisted chat workflow. The public experience is a synthetic demo; it is not a personal cloud-finance product.',
    audience: 'A portfolio demonstration of household finance workflows and reviewable local state, intended for recruiters and technical reviewers rather than real household record-keeping.',
    gallery: [
      { src: '/images/fft-dashboard.webp', alt: 'Finora synthetic household dashboard with finance overview', caption: 'Dashboard for the fictional demo household.' },
      { src: '/images/fft-expenses.webp', alt: 'Finora expense history screen', caption: 'Expense history with categories, filters and monthly records.' },
      { src: '/images/fft-milestones.webp', alt: 'Finora goals and milestones screen', caption: 'Goals and milestones.' },
      { src: '/images/fft-report.webp', alt: 'Finora report screen with financial summaries', caption: 'Reports with local financial summaries.' },
      { src: '/images/fft-chatbot.webp', alt: 'Finora assistant chat screen', caption: 'Assistant chat, using synthetic context.' },
      { src: '/images/fft-auth.webp', alt: 'Finora application entry screen', caption: 'Application entry.' },
    ],
    features: ['Local expense, budget, asset, goal and report workflows.', 'A public synthetic household that can be explored without an account.', 'Browser-local demo edits and a reset flow.', 'A chat route built around server-owned fictional context rather than browser financial entries.'],
    stack: ['React', 'Vite', 'React Router', 'Zustand', 'FastAPI', 'PostgreSQL', 'Gemini'],
    architecture: 'The documented public route opens the React demo workspace. Demo records are kept in a dedicated browser-local namespace; the synthetic assistant request goes to a FastAPI endpoint with a fixed fictional context. A separately guarded API and personal workspace exist, but the browser PIN flow is not server authentication.',
    decisions: ['Make the public demo synthetic by default rather than exposing personal records.', 'Keep demo edits local to the browser.', 'Do not imply cross-device cloud synchronization where the documented flow remains incomplete.'],
    testing: 'The project documentation records frontend and backend regression suites using synthetic records, mocks and isolated checks. Those records are project evidence, not a new live-database validation in this portfolio release.',
    limits: 'Personal browser data remains device-local, and personal cloud synchronization is not connected. Do not enter private information into the public demo or its chat.',
    links: [{ label: 'Open live demo', href: 'https://scintillating-donut-a597ff.netlify.app/' }, { label: 'View source', href: sourceLinks.finora }],
  },
  chit: {
    name: 'Chit Fund Analytics',
    status: 'Live app, human review required',
    overview: 'An authenticated tracking workflow that separates source messages, expected calculations, reviewed discrepancies and cash-flow records. The design makes the review step explicit rather than presenting calculations as an authoritative financial record.',
    audience: 'A portfolio-scale workflow for a reviewer who needs to inspect source inputs, calculation expectations and discrepancies before relying on a recorded financial view.',
    gallery: [
      { src: '/images/chit-sc-dashboard.webp', alt: 'Chit Fund Analytics financial overview dashboard', caption: 'Command center with the financial overview.' },
      { src: '/images/chit-sc-detail.webp', alt: 'Chit Fund Analytics chit detail screen', caption: 'Chit detail for a selected group.' },
      { src: '/images/chit-sc-rounds.webp', alt: 'Chit Fund Analytics rounds screen', caption: 'Rounds, with contributions and review status.' },
    ],
    features: ['Authenticated views for source information, expected calculations and recorded cash flow.', 'Explicit discrepancy/review treatment rather than a silent calculation pipeline.', 'Financial overview and individual chit/round detail screens.'],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL'],
    architecture: 'The project uses a web application layer with authenticated financial views and database-backed records. The portfolio represents the implementation as review-assisted: a displayed total or export remains subject to human validation.',
    decisions: ['Keep source, expected state and review outcome distinct.', 'Avoid describing the app as authoritative financial software.', 'Treat data-quality and integrity checks as part of the workflow rather than a claim that every record is correct.'],
    testing: 'The local project includes financial-integrity closeout documentation and automated project checks. This case study makes no new claim about current third-party financial correctness or a regulated-production release.',
    limits: 'Human review remains required. The application should not be used as an authoritative financial system without separate operational, audit and domain validation.',
    links: [{ label: 'Open live app', href: 'https://chitfund-analytics.vercel.app/' }, { label: 'View source', href: sourceLinks.chit }],
  },
  rag: {
    name: 'Evidence-Grounded RAG',
    status: 'Local demo, no public deployment',
    overview: 'A local demonstration for asking questions about synthetic PDF or TXT documents, then reviewing retrieved support. It aims to make citations, literal quote checks and abstention visible instead of treating a generated answer as sufficient evidence.',
    audience: 'A supervised local demonstration for a reviewer who wants to inspect evidence returned alongside an answer and test an unsupported question.',
    gallery: [],
    features: ['Synthetic PDF/TXT upload with bounded file validation.', 'Retrieved evidence and displayed source/quote inspection.', 'A response contract that includes citations and an abstention state.', 'Owner-scoped local document workflow rather than a shared public app.'],
    stack: ['React', 'FastAPI', 'PostgreSQL', 'pgvector', 'Gemini'],
    architecture: 'The documented local workflow is: synthetic document → chunking and retrieval → evidence-backed answer or abstention. The source validates source/quote relationships. A public deployment is not included, and the current live Gemini/pgvector path was not re-verified for this portfolio release.',
    decisions: ['Use synthetic documents for supervised demonstrations.', 'Expose retrieved support and abstention instead of implying an answer is inherently reliable.', 'Keep the portfolio claim scoped to the documented local workflow.'],
    testing: 'The local repository includes offline route/client checks and historical evaluation records. They do not renew live Gemini, pgvector or deployment verification, so no current live-integration metric is asserted here.',
    limits: 'There is no public deployment. Live Gemini and pgvector integration remain unverified in the current documented environment.',
    links: [{ label: 'View source', href: sourceLinks.rag }],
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

const small = (src) => src.replace('.webp', '-960.webp');
const statusClass = { fwms: 'status--live', finora: 'status--live', chit: 'status--caution' }[projectKey] ?? '';

const galleryMarkup = project.gallery.length ? `
  <section class="case-gallery" data-gallery tabindex="0" aria-roledescription="carousel" aria-label="${project.name} screenshot gallery">
    <div class="case-gallery__stage case-gallery__stage--${projectKey}">
      <button class="case-gallery__image-button" type="button" data-enlarge aria-label="Enlarge current image"><img data-gallery-image src="${project.gallery[0].src}" alt="${project.gallery[0].alt}" width="1920" height="1080" fetchpriority="high" /></button>
    </div>
    <div class="case-gallery__bar">
      <p aria-live="polite"><span data-gallery-caption>${project.gallery[0].caption}</span> <span class="case-gallery__counter" data-gallery-counter>1 / ${project.gallery.length}</span></p>
      <div class="case-gallery__controls"><button class="icon-button" type="button" data-gallery-previous aria-label="Show previous screenshot"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg></button><button class="icon-button" type="button" data-gallery-next aria-label="Show next screenshot"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button></div>
    </div>
    <div class="case-gallery__thumbs" role="group" aria-label="Choose a screenshot">${project.gallery.map((image, index) => `<button type="button" aria-label="Show screenshot ${index + 1}: ${image.caption}" aria-current="${index === 0}" data-gallery-thumb="${index}"><img src="${small(image.src)}" alt="" width="192" height="108" loading="lazy" /></button>`).join('')}</div>
  </section>` : `
  <section class="case-flow-section" aria-labelledby="workflow-title">
    <h2 id="workflow-title">How an answer is built</h2>
    <ol class="case-flow"><li><strong>Synthetic document</strong><span>PDF or TXT</span></li><li><strong>Retrieved evidence</strong><span>Source and quote, open to inspection</span></li><li><strong>Grounded answer</strong><span>Or an abstention when support is missing</span></li></ol>
  </section>`;

main.innerHTML = `
  <article class="case-study shell">
    <header class="case-hero">
      <div><p class="status ${statusClass}">${project.status}</p><h1>${project.name}</h1></div>
      <div class="case-hero__intro"><p>${project.overview}</p><div class="case-hero__actions">${project.links.map(externalLink).join('')}</div></div>
    </header>
    ${galleryMarkup}
    <div class="case-details">
      <section><h2>What it does</h2>${list(project.features)}</section>
      <section><h2>Who it is for</h2><p>${project.audience}</p><h3>Built with</h3><ul class="tag-list" aria-label="Built with">${project.stack.map((item) => `<li>${item}</li>`).join('')}</ul></section>
      <section><h2>Architecture</h2><p>${project.architecture}</p></section>
      <section><h2>Engineering decisions</h2>${list(project.decisions)}</section>
    </div>
    <div class="case-evidence">
      <section><h2>Testing</h2><p>${project.testing}</p></section>
      <section><h2>Scope and limits</h2><p>${project.limits}</p></section>
    </div>
    <nav class="case-pagination" aria-label="Browse case studies"><a href="/case-study.html?project=${previous}"><span>Previous project</span>${studies[previous].name}</a><a href="/case-study.html?project=${next}"><span>Next project</span>${studies[next].name}</a></nav>
  </article>`;

document.title = `${project.name} case study — Nithish Kumar V`;

const gallery = document.querySelector('[data-gallery]');
const lightbox = document.querySelector('[data-lightbox]');
let activeImage = 0;
let touchStartX = null;
let swiped = false;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function showInLightbox() {
  const image = project.gallery[activeImage];
  const target = lightbox.querySelector('[data-lightbox-image]');
  target.src = image.src;
  target.alt = image.alt;
  lightbox.querySelector('[data-lightbox-caption]').textContent = image.caption;
}

function updateGallery(nextIndex, shouldFocus = false) {
  if (!gallery || !project.gallery.length) return;
  activeImage = (nextIndex + project.gallery.length) % project.gallery.length;
  const image = project.gallery[activeImage];
  const stageImage = gallery.querySelector('[data-gallery-image]');
  stageImage.src = image.src;
  stageImage.alt = image.alt;
  stageImage.animate?.([{ opacity: 0.35 }, { opacity: 1 }], { duration: reducedMotion.matches ? 0 : 260, easing: 'ease-out' });
  if (lightbox.open) showInLightbox();
  gallery.querySelector('[data-gallery-caption]').textContent = image.caption;
  gallery.querySelector('[data-gallery-counter]').textContent = `${activeImage + 1} / ${project.gallery.length}`;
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
