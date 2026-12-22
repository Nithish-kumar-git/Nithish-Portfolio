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
  if (document.startViewTransition && !reducedMotion.matches) document.startViewTransition(apply);
  else apply();
  try {
    localStorage.setItem('theme', nextTheme);
  } catch {
    // Storage can be blocked; the choice then lasts for this page only.
  }
});
darkQuery.addEventListener('change', syncToggle);
syncToggle();
