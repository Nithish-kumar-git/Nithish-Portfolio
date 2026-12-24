/* Renders one case study to HTML. It runs at build time (see vite.config.js),
   so every project is a real page that works without JavaScript and has its
   own title and link preview. */
import { studies } from './studies.js';

export const studyKeys = Object.keys(studies);
export const studyUrl = (key) => `/work/${key}/`;

const arrow = '<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>';
const list = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
const externalLink = ({ label, href }, index) => `<a class="button ${index === 0 ? 'button--primary' : 'button--outline'}" href="${href}" target="_blank" rel="noopener">${label}</a>`;

const full = ({ file }) => `/images/${file}.webp`;
const small = ({ file }) => `/images/${file}-960.webp`;
const phone = (image) => (image.phone ? `/images/${image.file}-phone.webp` : '');

function gallery({ name, gallery: images, galleryNote }) {
  const [first] = images;
  const count = images.length;
  const thumb = (image, index) => `<button type="button" aria-label="Show screenshot ${index + 1}: ${image.caption}" aria-current="${index === 0}" data-gallery-thumb data-full="${full(image)}" data-phone="${phone(image)}" data-alt="${image.alt}" data-caption="${image.caption}"><img src="${small(image)}" alt="" width="192" height="120" loading="lazy" /></button>`;
  return `
  <section class="case-gallery" data-gallery tabindex="0" aria-roledescription="carousel" aria-label="${name} images">
    <div class="case-gallery__stage">
      <button class="case-gallery__image-button${first.phone ? ' has-phone' : ''}" type="button" data-enlarge aria-label="Enlarge current image"><picture><source media="(max-width: 680px)" srcset="${phone(first) || full(first)}" data-gallery-source /><img data-gallery-image src="${full(first)}" alt="${first.alt}" width="${first.width ?? 1920}" height="${first.height ?? 1200}" fetchpriority="high" /></picture></button>
    </div>
    <div class="case-gallery__bar">
      <p aria-live="polite"><span data-gallery-caption>${first.caption}</span>${count > 1 ? ` <span class="case-gallery__counter" data-gallery-counter>1 / ${count}</span>` : ''}</p>
      ${count > 1 ? '<div class="case-gallery__controls"><button class="icon-button" type="button" data-gallery-previous aria-label="Show previous screenshot"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg></button><button class="icon-button" type="button" data-gallery-next aria-label="Show next screenshot"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button></div>' : ''}
    </div>
    <p class="case-gallery__note">${galleryNote}</p>
    ${count > 1 ? `<div class="case-gallery__thumbs" role="group" aria-label="Choose a screenshot">${images.map(thumb).join('')}</div>` : ''}
  </section>`;
}

const flow = (steps) => `
  <section class="case-flow-section" aria-labelledby="workflow-title">
    <h2 id="workflow-title">How an answer is built</h2>
    <ol class="case-flow">${steps.map(([title, detail]) => `<li><strong>${title}</strong><span>${detail}</span></li>`).join('')}</ol>
  </section>`;

export function renderStudy(key) {
  const project = studies[key];
  const index = studyKeys.indexOf(key);
  const previous = studyKeys.at(index - 1);
  const next = studyKeys[(index + 1) % studyKeys.length];
  return `<article class="case-study case-study--${key}">
    <div class="case-top shell">
    <header class="case-hero">
      <div><p class="status ${project.tone ? `status--${project.tone}` : ''}">${project.status}</p><h1>${project.name}</h1></div>
      <div class="case-hero__intro"><p>${project.overview}</p><div class="case-hero__actions">${project.links.map(externalLink).join('')}</div></div>
    </header>
    ${gallery(project)}
    </div>
    <div class="case-body"><div class="shell">
    <section class="case-decisions" aria-labelledby="decisions-title">
      <h2 id="decisions-title">${project.decisionsTitle ?? 'Key decisions'}</h2>
      ${list(project.decisions)}
    </section>
    ${project.flow ? flow(project.flow) : ''}
    <div class="case-details">
      <section><h2>${project.featuresTitle ?? 'What it does'}</h2>${list(project.features)}</section>
      <div>
        <section><h2>Who it is for</h2><p>${project.audience}</p></section>
        <section><h2>${project.architectureTitle ?? 'Architecture'}</h2><p>${project.architecture}</p></section>
        <section><h2>${project.stackTitle ?? 'Built with'}</h2><ul class="tag-list">${project.stack.map((item) => `<li>${item}</li>`).join('')}</ul></section>
      </div>
    </div>
    <div class="case-evidence">
      <section><h2>${project.testingTitle ?? 'Testing'}</h2><p>${project.testing}</p></section>
      <section><h2>Scope and limits</h2><p>${project.limits}</p></section>
    </div>
    <nav class="case-pagination" aria-label="Browse case studies"><a href="${studyUrl(previous)}"><span>Previous project</span>${studies[previous].name}</a><a href="${studyUrl(next)}"><span>Next project</span><b>${studies[next].name}${arrow}</b></a></nav>
    </div></div>
  </article>`;
}
