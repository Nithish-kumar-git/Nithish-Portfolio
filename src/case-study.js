import './styles.css';
import './case-study.css';
import './theme.js';
import { revealOnScroll } from './reveal.js';

revealOnScroll('.case-decisions h2, .case-decisions li, .case-flow-section h2, .case-flow li, .case-details section, .case-evidence, .case-pagination a');

/* The page itself is built in case-template.js. This file runs its gallery. */
const gallery = document.querySelector('[data-gallery]');
const lightbox = document.querySelector('[data-lightbox]');
const enlarge = gallery.querySelector('[data-enlarge]');
const stageImage = gallery.querySelector('[data-gallery-image]');
const stageSource = gallery.querySelector('[data-gallery-source]');
const caption = gallery.querySelector('[data-gallery-caption]');
const thumbs = [...gallery.querySelectorAll('[data-gallery-thumb]')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let activeImage = 0;
let touchStartX = null;
let swiped = false;

function showInLightbox() {
  const image = lightbox.querySelector('[data-lightbox-image]');
  image.src = stageImage.currentSrc || stageImage.src;
  image.alt = stageImage.alt;
  lightbox.querySelector('[data-lightbox-caption]').textContent = caption.textContent;
}

function updateGallery(nextIndex, shouldFocus = false) {
  if (!thumbs.length) return;
  const direction = Math.sign(nextIndex - activeImage);
  activeImage = (nextIndex + thumbs.length) % thumbs.length;
  const { full, phone, alt, caption: text } = thumbs[activeImage].dataset;
  stageSource.srcset = phone || full;
  stageImage.src = full;
  stageImage.alt = alt;
  enlarge.classList.toggle('has-phone', Boolean(phone));
  caption.textContent = text;
  if (direction && !reducedMotion.matches) {
    const timing = { duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)' };
    stageImage.animate([{ opacity: 0, transform: `translateX(${direction * 36}px)` }, { opacity: 1, transform: 'none' }], timing);
    caption.animate([{ opacity: 0 }, { opacity: 1 }], timing);
  }
  // The <picture> picks its file asynchronously, so wait for it before copying it.
  if (lightbox.open) stageImage.decode().catch(() => {}).then(showInLightbox);
  gallery.querySelector('[data-gallery-counter]').textContent = `${activeImage + 1} / ${thumbs.length}`;
  thumbs.forEach((thumb, index) => thumb.setAttribute('aria-current', String(index === activeImage)));
  if (shouldFocus) thumbs[activeImage].focus();
}

function handleArrowKeys(event) {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  updateGallery(activeImage + (event.key === 'ArrowRight' ? 1 : -1));
}

gallery.querySelector('[data-gallery-previous]')?.addEventListener('click', () => updateGallery(activeImage - 1));
gallery.querySelector('[data-gallery-next]')?.addEventListener('click', () => updateGallery(activeImage + 1));
thumbs.forEach((thumb, index) => thumb.addEventListener('click', () => updateGallery(index, true)));
gallery.addEventListener('keydown', handleArrowKeys);
gallery.addEventListener('pointerdown', (event) => { touchStartX = event.clientX; swiped = false; });
gallery.addEventListener('pointerup', (event) => {
  if (touchStartX === null) return;
  const distance = event.clientX - touchStartX;
  if (Math.abs(distance) > 42) {
    swiped = true;
    updateGallery(activeImage + (distance < 0 ? 1 : -1));
  }
  touchStartX = null;
});

enlarge.addEventListener('click', () => {
  // A swipe that ends on the image also fires a click; only a real click enlarges it.
  if (swiped) { swiped = false; return; }
  showInLightbox();
  lightbox.showModal();
});
lightbox.querySelector('[data-close-lightbox]').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (event) => { if (event.target === lightbox) lightbox.close(); });
lightbox.addEventListener('keydown', handleArrowKeys);
