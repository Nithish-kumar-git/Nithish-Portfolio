/* Content below the fold rises into place the first time it is scrolled to.
   Only elements that start below the viewport are ever hidden, and only from
   here, so nothing is lost without JavaScript or with reduced motion. */
export function revealOnScroll(selector) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const below = [...document.querySelectorAll(selector)].filter((element) => element.getBoundingClientRect().top > window.innerHeight);
  const observer = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting || entry.boundingClientRect.top < 0).forEach(({ target }, index) => {
      target.style.setProperty('--delay', `${Math.min(index, 5) * 80}ms`);
      target.classList.add('is-visible');
      observer.unobserve(target);
      // Hand the element back to its own hover transitions once it has settled.
      window.setTimeout(() => target.classList.remove('reveal', 'is-visible'), 1300);
    });
  }, { rootMargin: '0px 0px -8%' });
  below.forEach((element) => {
    element.classList.add('reveal');
    observer.observe(element);
  });
  // Keyboard focus and in-page search can land on something not yet scrolled to.
  document.addEventListener('focusin', ({ target }) => target.closest('.reveal')?.classList.add('is-visible'));
  window.addEventListener('beforeprint', () => below.forEach((element) => element.classList.remove('reveal')));
}
