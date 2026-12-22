/* Light/dark theme toggle shared by the homepage and the case studies.
   The saved choice is applied by a small inline script in <head> before first paint. */
const root = document.documentElement;
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const toggle = document.querySelector('[data-theme-toggle]');

const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : darkQuery.matches);

function syncToggle() {
  toggle?.setAttribute('aria-pressed', String(isDark()));
}

toggle?.addEventListener('click', () => {
  const nextTheme = isDark() ? 'light' : 'dark';
  const apply = () => {
    root.dataset.theme = nextTheme;
    syncToggle();
  };
  if (document.startViewTransition && !reducedMotion.matches) {
    // The new theme opens as a circle from the button.
    const { left, top, width, height } = toggle.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.add('theme-change');
    const transition = document.startViewTransition(apply);
    transition.ready.then(() => root.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 550, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' },
    )).catch(() => {});
    transition.finished.finally(() => root.classList.remove('theme-change'));
  } else apply();
  try {
    localStorage.setItem('theme', nextTheme);
  } catch {
    // Storage can be blocked; the choice then lasts for this page only.
  }
});
darkQuery.addEventListener('change', syncToggle);
syncToggle();
