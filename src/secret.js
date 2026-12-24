/* The full stop in "Systems for the decisions behind the work." opens the
   decisions behind this page. Typing "why" anywhere does the same. */
const dot = document.querySelector('[data-secret-dot]');
const notes = document.querySelector('[data-secret]');

if (dot && notes?.showModal) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'dot';
  button.textContent = '.';
  button.setAttribute('aria-haspopup', 'dialog');
  dot.replaceWith(button);

  const open = () => {
    if (notes.open || document.querySelector('dialog[open]')) return;
    const { left, top, width, height } = button.getBoundingClientRect();
    notes.showModal();
    // The panel grows out of the full stop, or from its nearest edge when that has scrolled away.
    const panel = notes.getBoundingClientRect();
    const within = (value, max) => Math.min(Math.max(value, 0), max);
    const x = within(left + width / 2 - panel.left, panel.width);
    const y = within(top + height * 0.8 - panel.top, panel.height);
    notes.style.setProperty('--from', `${x}px ${y}px`);
    notes.classList.add('is-open');
  };
  button.addEventListener('click', open);
  notes.addEventListener('close', () => notes.classList.remove('is-open'));
  notes.addEventListener('click', (event) => {
    if (event.target === notes || event.target.closest('[data-secret-close]')) notes.close();
  });

  let typed = '';
  document.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.key.length !== 1) return;
    typed = (typed + event.key.toLowerCase()).slice(-3);
    if (typed === 'why') open();
  });
  console.info('Systems for the decisions behind the work. To see the decisions behind this page, type "why".');
}
