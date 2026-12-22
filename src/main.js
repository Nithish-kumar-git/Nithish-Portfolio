import './styles.css';
import './theme.js';

const header = document.querySelector('[data-header]');
const menuToggle = document.querySelector('[data-menu-toggle]');
const mobileMenu = document.querySelector('[data-mobile-menu]');
const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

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
}, { rootMargin: '-40% 0px -55%' });
sections.forEach((section) => sectionObserver.observe(section));

/* Project media settles into place on first view. Text is never hidden. */
const revealed = document.querySelectorAll('.reveal');
if (motionQuery.matches) {
  revealed.forEach((element) => element.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.2 });
  revealed.forEach((element) => revealObserver.observe(element));
}

/* Name the clicked project's image so browsers that support cross-page
   view transitions morph it into the case-study gallery. */
document.querySelectorAll('a[href^="/case-study.html"]').forEach((link) => {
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
  } catch {
    copyStatus.textContent = 'Copy is unavailable here. Select the address above instead.';
  }
});
