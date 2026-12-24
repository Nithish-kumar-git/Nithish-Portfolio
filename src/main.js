import './styles.css';
import './theme.js';
import './secret.js';
import { revealOnScroll } from './reveal.js';

const header = document.querySelector('[data-header]');
const menuToggle = document.querySelector('[data-menu-toggle]');
const mobileMenu = document.querySelector('[data-mobile-menu]');

/* Mobile menu */
function setMenu(open, returnFocus = true) {
  if (!menuToggle || !mobileMenu) return;
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  mobileMenu.hidden = !open;
  header?.classList.toggle('site-header--menu', open);
  document.body.classList.toggle('menu-open', open);
  if (open) mobileMenu.querySelector('a')?.focus();
  else if (returnFocus) menuToggle.focus();
}

const menuIsOpen = () => menuToggle?.getAttribute('aria-expanded') === 'true';
menuToggle?.addEventListener('click', () => setMenu(!menuIsOpen()));
mobileMenu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  setMenu(false, false);
  if (link.hash) document.querySelector(link.hash)?.focus({ preventScroll: true });
}));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuIsOpen()) setMenu(false);
});
window.matchMedia('(min-width: 861px)').addEventListener('change', (event) => {
  if (event.matches && menuIsOpen()) setMenu(false, false);
});

/* The header is transparent over the blue hero and solid once it has scrolled past. */
const hero = document.querySelector('.hero');
if (header && hero) {
  new IntersectionObserver(([entry]) => {
    header.classList.toggle('site-header--raised', !entry.isIntersecting);
  }, { rootMargin: '-72px 0px 0px' }).observe(hero);
}

/* Mark the section being read in the navigation. */
const navLinks = [...document.querySelectorAll('[data-nav-links] a')];
const sections = navLinks.map((link) => document.querySelector(link.hash)).filter(Boolean);
const visibleSections = new Set();
/* One marker glides between links instead of each link drawing its own. */
const navList = document.querySelector('[data-nav-links]');
const marker = document.querySelector('[data-nav-marker]');
function moveMarker(link = navLinks.find((item) => item.hasAttribute('aria-current'))) {
  marker.classList.toggle('is-visible', Boolean(link));
  if (!link) return;
  marker.style.setProperty('--x', `${link.offsetLeft}px`);
  marker.style.setProperty('--w', `${link.offsetWidth}px`);
}
navLinks.forEach((link) => {
  link.addEventListener('pointerenter', () => moveMarker(link));
  link.addEventListener('focus', () => moveMarker(link));
});
navList.addEventListener('pointerleave', () => moveMarker());
navList.addEventListener('focusout', () => moveMarker());
window.addEventListener('resize', () => moveMarker());

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) visibleSections.add(entry.target);
    else visibleSections.delete(entry.target);
  });
  const current = sections.findLast((section) => visibleSections.has(section));
  navLinks.forEach((link) => {
    if (current && link.hash === `#${current.id}`) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
  moveMarker();
}, { rootMargin: '-40% 0px -55%' });
sections.forEach((section) => sectionObserver.observe(section));

/* The whole page takes on the colour of the project being read. Without this
   script, or with reduced motion, each project keeps its own coloured band. */
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('blend');
  const inView = new Set();
  const toneObserver = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => (isIntersecting ? inView.add(target) : inView.delete(target)));
    const [current] = inView;
    if (current) document.body.dataset.tone = current.dataset.tone;
    else delete document.body.dataset.tone;
  }, { rootMargin: '-50% 0px -50%' });
  document.querySelectorAll('.project--main').forEach((project) => toneObserver.observe(project));
}

revealOnScroll('.section-heading, .project--main > *, .project--small, .projects-more, .about__intro, .skills > div, .research-card, .education-grid > h2, .records-title, .records li, .contact__copy, .contact__actions');

/* Name the clicked project's image so browsers that support cross-page
   view transitions morph it into the case-study gallery. */
document.querySelectorAll('a[href^="/work/"]').forEach((link) => {
  link.addEventListener('click', () => {
    document.querySelectorAll('[data-shot]').forEach((shot) => { shot.style.viewTransitionName = ''; });
    const shot = link.closest('.project')?.querySelector('[data-shot]');
    if (shot) shot.style.viewTransitionName = 'project-shot';
  });
});

/* Copy email */
const copyButton = document.querySelector('[data-copy-email]');
const copyStatus = document.querySelector('[data-copy-status]');
copyButton?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copyButton.dataset.email);
    copyStatus.textContent = 'Email copied.';
    copyButton.classList.add('is-copied');
    window.setTimeout(() => copyButton.classList.remove('is-copied'), 1800);
  } catch {
    copyStatus.textContent = 'Copy is unavailable here. Select the address above instead.';
  }
});
