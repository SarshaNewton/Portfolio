// ===== Seamless Carousel (synchronous prewrap, no full-track scroll, spam-click safe) =====
const track   = document.querySelector('.carousel-track');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');

let items = [];                 // includes clones
let itemsPerView = 3;           // updated via setItemsPerView()
let currentIndex = 0;           // index in `items`
let totalSlides = 0;            // count of real slides
let lastTransform = '';
let isAnimating = false;        // lock during animation
let pendingSteps = 0;           // queued +1/-1 steps if user spam-clicks
let transTimer = null;          // safety timer for transitionend

const TRANS_MS = 400;           // keep in sync with CSS transition

const isClone = (el) => el && el.classList.contains('is-clone');

// Keep JS and CSS in sync (CSS uses --items-per-view for flex-basis)
function setItemsPerView() {
  const n = window.innerWidth <= 768 ? 1 : 3;
  document.documentElement.style.setProperty('--items-per-view', n);
  itemsPerView = n;
  return n;
}

function setTransition(on = true) {
  track.style.transition = on ? `transform ${TRANS_MS}ms ease` : 'none';
}

function applyTransform() {
  const offset = (100 / itemsPerView) * currentIndex;
  const t = `translate3d(-${offset}%, 0, 0)`;  // GPU-friendly
  if (t === lastTransform) return;
  lastTransform = t;
  track.style.transform = t;
}

function updateCenter() {
  items.forEach(el => el.classList.remove('center'));
  let pos = currentIndex + Math.floor(itemsPerView / 2);
  pos = (pos % items.length + items.length) % items.length; // wrap safe
  if (items[pos]) items[pos].classList.add('center');       // allow clone center
}

function goTo(index, { animate = true, updateCenterNow = true } = {}) {
  setTransition(animate);
  currentIndex = index;
  applyTransform();
  if (updateCenterNow) updateCenter();
}

function forceNoAnimJump(newIndex) {
  // Turn off transition, jump, *force reflow*, then re-enable transition
  setTransition(false);
  currentIndex = newIndex;
  applyTransform();
  // Force reflow so the browser commits the no-anim transform immediately
  // eslint-disable-next-line no-unused-expressions
  track.offsetHeight;
  setTransition(true);
}

// Pre-wrap BEFORE the move so we always animate exactly one slide
function prewrapIfNeeded(dir) {
  const nextIndex = currentIndex + dir;

  // Real region spans [itemsPerView, itemsPerView + totalSlides - 1]
  const realStart = itemsPerView;
  const realEnd   = itemsPerView + totalSlides - 1;

  // If stepping right lands in right clones, jump left by one full set (no animation)
  if (dir > 0 && nextIndex > realEnd) {
    const newIndex = currentIndex - totalSlides;
    forceNoAnimJump(newIndex);
    return true;
  }

  // If stepping left lands in left clones, jump right by one full set (no animation)
  if (dir < 0 && nextIndex < realStart) {
    const newIndex = currentIndex + totalSlides;
    forceNoAnimJump(newIndex);
    return true;
  }
  return false;
}

function armTransitionSafety() {
  clearTimeout(transTimer);
  transTimer = setTimeout(onTransitionComplete, TRANS_MS + 80);
}

function onTransitionComplete() {
  clearTimeout(transTimer);
  isAnimating = false;

  // Drain one queued step at a time to keep things stable
  if (pendingSteps !== 0) {
    const dir = pendingSteps > 0 ? 1 : -1;
    pendingSteps -= dir;
    requestAnimationFrame(() => step(dir));
  }
}

function step(dir) {
  // If animating, queue the intent (bounded so it can't explode)
  if (isAnimating) {
    const nextQueued = pendingSteps + dir;
    pendingSteps = Math.max(-6, Math.min(6, nextQueued));
    return;
  }

  // If next move would enter clone zone, prewrap instantly (no animation)
  prewrapIfNeeded(dir);

  isAnimating = true;
  goTo(currentIndex + dir, { animate: true, updateCenterNow: true });
  armTransitionSafety();
}

function next() { step(1); }
function prev() { step(-1); }

// Build (or rebuild) carousel with clones
function buildCarousel() {
  clearTimeout(transTimer);
  isAnimating = false;
  pendingSteps = 0;

  // Remove existing clones
  Array.from(track.children).forEach(el => { if (isClone(el)) el.remove(); });

  const originals = Array.from(track.children);
  totalSlides = originals.length;

  setItemsPerView();

  // Create clones at both ends equal to itemsPerView
  for (let i = 0; i < itemsPerView; i++) {
    const firstClone = originals[i % totalSlides].cloneNode(true);
    const lastClone  = originals[(totalSlides - 1 - i + totalSlides) % totalSlides].cloneNode(true);
    firstClone.classList.add('is-clone');
    lastClone.classList.add('is-clone');
    track.appendChild(firstClone);                    // right clones
    track.insertBefore(lastClone, track.firstChild);  // left clones
  }

  items = Array.from(track.children);

  // Start with first REAL slide centered
  currentIndex = itemsPerView - Math.floor(itemsPerView / 2);

  setTransition(false);
  applyTransform();

  // Set center manually for the starting view
  items.forEach(el => el.classList.remove('center'));
  const startCenter = (currentIndex + Math.floor(itemsPerView / 2)) % items.length;
  if (items[startCenter]) items[startCenter].classList.add('center');

  // Force reflow and then re-enable transition
  // eslint-disable-next-line no-unused-expressions
  track.offsetHeight;
  setTransition(true);
}

// Listen for the transform transition finishing
track.addEventListener('transitionend', (e) => {
  if (e.propertyName !== 'transform') return;
  onTransitionComplete();
});

// Controls
nextBtn.addEventListener('click', next);
prevBtn.addEventListener('click', prev);

// Arrow keys (ignore hold-repeats)
document.addEventListener('keydown', (e) => {
  if (e.repeat) return;
  if (e.key === 'ArrowRight') next();
  if (e.key === 'ArrowLeft')  prev();
});

// Debounced resize (rebuild on 1↔3 change; otherwise just re-apply transform)
let lastPerView = null;
let resizeTimer;
function handleResize() {
  const now = window.innerWidth <= 768 ? 1 : 3;
  if (now !== lastPerView) {
    lastPerView = now;
    buildCarousel();
  } else {
    // same layout; just re-apply transform for the new width
    setTransition(false);
    applyTransform();
    // eslint-disable-next-line no-unused-expressions
    track.offsetHeight;
    setTransition(true);
  }
}
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(handleResize, 120);
});

// Init
buildCarousel();
lastPerView = itemsPerView;
