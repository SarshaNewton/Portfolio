// ===== Elements =====
const container = document.querySelector('.home-carousel-container') || document.querySelector('.carousel-container');
let track       = document.querySelector('.home-carousel-track') || document.querySelector('.carousel-track'); // NOTE: let (we may re-query)
const prevBtn   = document.querySelector('.home-carousel-btn.prev') || document.querySelector('.carousel-btn.prev'); // up on mobile
const nextBtn   = document.querySelector('.home-carousel-btn.next') || document.querySelector('.carousel-btn.next'); // down on mobile
let dotsWrap = document.getElementById('home-carousel-dots') || document.getElementById('carousel-dots');

const TRANS_MS = 400;

// ===== Mode detection =====
const isMobile = () => window.innerWidth <= 768;

if (!container || !track) {
  console.warn('Carousel markup not found, skipping carousel init.');
} else {

// ===== Helpers =====
const isClone = (el) => el && el.classList.contains('is-clone');

// ===== State =====
let items = [];                 // includes clones
let itemsPerView = 3;           // ALWAYS 3 (desktop + mobile)
let currentIndex = 0;           // index in `items`
let totalSlides = 0;            // count of real slides
let lastTransform = '';
let isAnimating = false;
let pendingSteps = 0;
let transTimer = null;
let axis = isMobile() ? 'y' : 'x'; // 'x' desktop, 'y' mobile

// keep named handlers so we can remove them cleanly
function onTransitionEnd(e) {
  if (e.propertyName !== 'transform') return;
  onTransitionComplete();
}

// Ensure dots container exists
function ensureDotsWrap() {
  if (dotsWrap) return dotsWrap;
  dotsWrap = document.createElement('div');
  dotsWrap.className = 'home-carousel-dots';
  dotsWrap.id = 'home-carousel-dots';
  // append inside the visible carousel area
  const trackContainer = container.querySelector('.carousel-track-container') || container;
  trackContainer.appendChild(dotsWrap);
  return dotsWrap;
}

// map currentIndex (leftmost, including clones) -> real slide index (0..totalSlides-1)
function realIndexFromCurrent() {
  const realStart = itemsPerView;
  let centerIndex = currentIndex + Math.floor(itemsPerView / 2);
  let real = (centerIndex - realStart) % totalSlides;
  if (real < 0) real += totalSlides;
  return real;
}

// set the selected real slide as CENTER
function indexForRealCentered(realIdx) {
  const target = itemsPerView + realIdx - Math.floor(itemsPerView / 2);
  // wrap into items array (clones included)
  const len = items.length;
  return ((target % len) + len) % len;
}

function setActiveDot(realIdx) {
  const btns = dotsWrap?.querySelectorAll('button');
  if (!btns) return;
  btns.forEach((b,i)=> b.setAttribute('aria-selected', i === realIdx ? 'true' : 'false'));
}

function buildDots() {
  ensureDotsWrap();
  dotsWrap.innerHTML = '';
  for (let i = 0; i < totalSlides; i++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    btn.addEventListener('click', () => {
      const target = indexForRealCentered(i);

      // If we're mid-animation, cancel it
      if (isAnimating) {
        clearTimeout(transTimer);
        isAnimating = false;
        pendingSteps = 0;
      }

      // Jump cleanly
      setTransition(true);
      currentIndex = target;
      applyTransform();
      updateCenter();
    });
    dotsWrap.appendChild(btn);
  }
}

function onKey(e) {
  if (e.repeat) return;
  if (!isMobile()) {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft')  prev();
  } else {
    if (e.key === 'ArrowDown') next();
    if (e.key === 'ArrowUp')   prev();
  }
}

function setNavHeightVar(){
  const nav = document.getElementById('nav');
  if(!nav) return;
  document.documentElement
    .style.setProperty('--nav-h', (nav.offsetHeight||0) + 'px');
}
setNavHeightVar();
window.addEventListener('resize', setNavHeightVar);

// ===== Core =====
function setItemsPerView() {
  const n = 3;
  document.documentElement.style.setProperty('--items-per-view', n);
  itemsPerView = n;
  axis = isMobile() ? 'y' : 'x';
  return n;
}

function setTransition(on = true) {
  track.style.transition = on ? `transform ${TRANS_MS}ms ease` : 'none';
}

function applyTransform() {
    const offset = (100 / itemsPerView) * currentIndex;
    const t = axis === 'x'
      ? `translate3d(-${offset}%, 0, 0)`
      : `translate3d(0, -${offset}%, 0)`;
    if (t === lastTransform) return;
    lastTransform = t;
    track.style.transform = t;
}

function updateCenter() {
  items.forEach(el => el.classList.remove('center'));
  let pos = currentIndex + Math.floor(itemsPerView / 2);
  pos = (pos % items.length + items.length) % items.length;
  if (items[pos]) items[pos].classList.add('center');
}

function goTo(index, { animate = true, updateCenterNow = true } = {}) {
  setTransition(animate);
  currentIndex = index;
  applyTransform();
  if (updateCenterNow) updateCenter();
}

function forceNoAnimJump(newIndex) {
  setTransition(false);
  currentIndex = newIndex;
  applyTransform();
  // force reflow
  // eslint-disable-next-line no-unused-expressions
  track.offsetHeight;
  setTransition(true);
}

function prewrapIfNeeded(dir) {
  const nextIndex = currentIndex + dir;
  const realStart = itemsPerView;
  const realEnd   = itemsPerView + totalSlides - 1;

  if (dir > 0 && nextIndex > realEnd) {
    forceNoAnimJump(currentIndex - totalSlides);
    return true;
  }
  if (dir < 0 && nextIndex < realStart) {
    forceNoAnimJump(currentIndex + totalSlides);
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
  if (pendingSteps !== 0) {
    const dir = pendingSteps > 0 ? 1 : -1;
    pendingSteps -= dir;
    requestAnimationFrame(() => step(dir));
  }
  setActiveDot(realIndexFromCurrent());
}

function step(dir) {
  if (isAnimating) {
    const nextQueued = pendingSteps + dir;
    pendingSteps = Math.max(-6, Math.min(6, nextQueued));
    return;
  }
  prewrapIfNeeded(dir);
  isAnimating = true;
  goTo(currentIndex + dir, { animate: true, updateCenterNow: true });
  armTransitionSafety();
}

function next() { step(1); }
function prev() { step(-1); }

// Build (or rebuild) carousel with clones (works for both axes)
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
    track.appendChild(firstClone);                    // right/bottom clones
    track.insertBefore(lastClone, track.firstChild);  // left/top clones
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

  // force reflow, then enable transition
  // eslint-disable-next-line no-unused-expressions
  track.offsetHeight;
  
  buildDots();
  setActiveDot(realIndexFromCurrent());

  setTransition(true);
}

function attachListeners() {
  track.addEventListener('transitionend', onTransitionEnd);
  nextBtn?.addEventListener('click', next);
  prevBtn?.addEventListener('click', prev);
  document.addEventListener('keydown', onKey);
}

function detachListeners() {
  track.removeEventListener('transitionend', onTransitionEnd);
  nextBtn?.removeEventListener('click', next);
  prevBtn?.removeEventListener('click', prev);
  document.removeEventListener('keydown', onKey);
}

function setup() {
  buildCarousel();
  attachListeners();
}

function teardown() {
  clearTimeout(transTimer);
  isAnimating = false;
  pendingSteps = 0;

  detachListeners();

  setTransition(false);
  track.style.transform = 'none';
  lastTransform = '';

  // Remove clones and classes
  Array.from(track.children).forEach(el => { if (isClone(el)) el.remove(); });
  items.forEach(el => el.classList.remove('center'));

  // (No replaceWith! Keep the same node so `track` stays valid)
}

// ===== Init & resize handling =====
setup();

let rszTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(rszTimer);
  rszTimer = setTimeout(() => {
    const wantAxis = isMobile() ? 'y' : 'x';
    if (wantAxis !== axis) {
      // flip axis cleanly
      teardown();
      axis = wantAxis;
      setup();
    } else {
      // same axis: just re-apply transform for new dimensions
      setTransition(false);
      applyTransform();
      // eslint-disable-next-line no-unused-expressions
      track.offsetHeight;
      setTransition(true);
    }
  }, 120);
});
}
