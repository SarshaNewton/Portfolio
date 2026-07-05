// ===== Cached refs =====
const overlay   = document.getElementById('overlay');
const stages    = Array.from(document.querySelectorAll('.stage'));
const projectsContainer = document.getElementById('projects-container');
const menuDiv = document.getElementById('menu');

// ===== State =====
let ticking = false;
let vw = window.innerWidth;
let vh = window.innerHeight;

const minWidth = 360, maxWidth = 1920, minMult = 0.8, maxMult = 1.2;

// Track last-applied values to avoid redundant style writes
const last = {
  overlayHidden: null,
  overlayScale: null,
  darkFadeOpacity: null,
  aboutDescOpacity: null,
  aboutEpicOpacity: null,
  stageOpacity: new Map(),
  hyperDisplay: null,
  hyperOpacity: null,
  // (no per-frame projects tracking anymore)
};

// ===== Utils =====
const clamp01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
const calcZoomMultiplier = (w) => {
  const width = Math.min(Math.max(w, minWidth), maxWidth);
  return minMult + (maxMult - minMult) * ((width - minWidth) / (maxWidth - minWidth));
};
const setStyleIfChanged = (el, key, val, bucket = last) => {
  const storeKey = el.id ? `${el.id}:${key}` : `${key}:${Math.random()}`;
  if (bucket[storeKey] === val) return;
  el.style[key] = val;
  bucket[storeKey] = val;
};

function onScrollFrame(){
  ticking = false;

  // === READS (do all reads first)
  const y = window.scrollY;
  const sectionHeight = vh * (stages.length);
  const progress = Math.min(y / sectionHeight, 1);
  const segment = 1 / stages.length;
  const currentIndex = Math.floor(progress / segment);
  const localProgress = (progress % segment) / segment;

  const zoomMultiplier = calcZoomMultiplier(vw);

  // === WRITES (batch + only when changed)

  // Stage opacities (special-case index 2: show only when on screen)
  for (let i = 0; i < stages.length; i++) {
    let opacityVal = (i === currentIndex) ? 1 : 0;
    if (i === 2) { // hyperspeed stage
      opacityVal = onHyperScreen ? 1 : 0;
    }
    if (last.stageOpacity.get(stages[i]) !== opacityVal) {
      stages[i].style.opacity = opacityVal;
      stages[i].style.pointerEvents = opacityVal > 0.05 ? 'auto' : 'none';
      last.stageOpacity.set(stages[i], opacityVal);
    }
  }

  // Overlay zoom (only while on stage 0)
  const shouldHideOverlay = currentIndex !== 0;
  if (last.overlayHidden !== shouldHideOverlay) {
    overlay.classList.toggle('is-hidden', shouldHideOverlay);
    last.overlayHidden = shouldHideOverlay;
    menuDiv.style.opacity = 0.6;
  }
  if (!shouldHideOverlay) {
    const t = easeOutCubic(localProgress);
    const scale = 1 + t * zoomMultiplier;
    if (last.overlayScale !== scale) {
      overlay.style.transform = `scale(${scale})`;
      last.overlayScale = scale;
    }
    menuDiv.style.opacity = 1;
  }



  // (Projects fade handled by IntersectionObserver below)
}

function requestTick(){
  if (!ticking){
    ticking = true;
    requestAnimationFrame(onScrollFrame);
  }
}

// Listeners
window.addEventListener('scroll', requestTick, { passive: true });
window.addEventListener('resize', () => {
  // consolidate resize work; avoid immediate layouts
  vw = window.innerWidth;
  vh = window.innerHeight;
  requestTick();
}, { passive: true });

// Initial paint
requestTick();

// Optional: defer heavy inits
if ('requestIdleCallback' in window) {
  requestIdleCallback(() => {
    // lazy inits if you add any later
  });
}

// ===== Projects fade (in/out every time) via IntersectionObserver =====
(() => {
  const proj = document.querySelector('.home-carousel-container');
  if (!proj) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        proj.classList.toggle('visible', entry.isIntersecting);
      });
    },
    { threshold: 0.81 } // toggle when ~81% is in view
  );

  observer.observe(proj);
})();
