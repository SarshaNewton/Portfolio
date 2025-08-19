// ====== Carousel (seamless, responsive 1↔3 per view) ======
const track   = document.querySelector('.carousel-track');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');

let items = [];            // live list (includes clones)
let itemsPerView = 3;      // will be set by setItemsPerView()
let currentIndex = 0;      // index in `items` (includes clones)
let totalSlides = 0;       // count of real slides (no clones)
let lastTransform = '';    // guard for spurious transitionend

// --- utilities ---
const isClone = (el) => el.classList.contains('is-clone');

function setItemsPerView() {
  const n = window.innerWidth <= 768 ? 1 : 3;
  // expose to CSS so flex-basis math stays perfect
  document.documentElement.style.setProperty('--items-per-view', n);
  itemsPerView = n;
  return n;
}

function setTransition(on = true) {
  track.style.transition = on ? 'transform 400ms ease' : 'none';
}

function applyTransform() {
  const offset = (100 / itemsPerView) * currentIndex;
  const t = `translateX(-${offset}%)`;
  if (t === lastTransform) return;
  lastTransform = t;
  track.style.transform = t;
}

function updateCenter() {
  items.forEach(el => el.classList.remove('center'));

  // Middle of the viewport
  let pos = currentIndex + Math.floor(itemsPerView / 2);
  pos = (pos % items.length + items.length) % items.length; // safe wrap

  // ✅ center the actual middle element, even if it’s a clone
  if (items[pos]) items[pos].classList.add('center');
}

function goTo(index, { animate = true } = {}) {
  setTransition(animate);
  currentIndex = index;
  applyTransform();
  updateCenter();
}

function next() { goTo(currentIndex + 1); }
function prev() { goTo(currentIndex - 1); }

// --- build / rebuild with correct clones ---
function buildCarousel() {
  // remove existing clones
  Array.from(track.children).forEach(el => { if (isClone(el)) el.remove(); });

  const originals = Array.from(track.children);
  totalSlides = originals.length;

  setItemsPerView();

  // make clones
  for (let i = 0; i < itemsPerView; i++) {
    const firstClone = originals[i % totalSlides].cloneNode(true);
    const lastClone  = originals[(totalSlides - 1 - i + totalSlides) % totalSlides].cloneNode(true);
    firstClone.classList.add('is-clone');
    lastClone.classList.add('is-clone');
    track.appendChild(firstClone);
    track.insertBefore(lastClone, track.firstChild);
  }

  items = Array.from(track.children);

  // ✅ start so that the FIRST REAL item is centered & gets bigger
  currentIndex = itemsPerView - Math.floor(itemsPerView / 2);

  setTransition(false);
  applyTransform();
  updateCenter();
  requestAnimationFrame(() => setTransition(true));
}

// --- wrap/snap only when actually on a clone ---
track.addEventListener('transitionend', () => {
  const at = items[currentIndex];
  if (!at) return;

  if (isClone(at)) {
    // Map clone index to its real twin:
    // If we're inside the left clones, shift forward by totalSlides.
    // If we're inside the right clones, shift backward by totalSlides.
    const mappedIndex = (currentIndex < itemsPerView)
      ? currentIndex + totalSlides
      : currentIndex - totalSlides;

    goTo(mappedIndex, { animate: false });
  }
});

// --- controls ---
nextBtn.addEventListener('click', next);
prevBtn.addEventListener('click', prev);

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') next();
  if (e.key === 'ArrowLeft')  prev();
});

// --- rebuild on breakpoint change (1↔3) ---
let lastPerView = null;
function handleResize() {
  const now = window.innerWidth <= 768 ? 1 : 3;
  if (now !== lastPerView) {
    lastPerView = now;
    buildCarousel();
  }
}
window.addEventListener('resize', handleResize);

// --- init ---
buildCarousel();
lastPerView = itemsPerView;
