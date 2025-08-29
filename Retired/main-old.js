// ===== Cached refs =====
const overlay   = document.getElementById('overlay');
const darkFade  = document.getElementById('dark-fade');
const aboutDesc = document.getElementById('about-first');
const aboutEpic = document.getElementById('about-epic');
const about     = document.getElementById('about-me-container');
const stages    = Array.from(document.querySelectorAll('.stage'));
const hyperWrap = document.getElementById('hyper-speed-container');
const hyperVid  = document.getElementById('idk');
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

  // Only compute expensive rects we actually need this frame
  const hyperRect = hyperWrap.getBoundingClientRect();
  const onHyperScreen = !(hyperRect.bottom <= 0 || hyperRect.top >= vh);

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

  // About text stagger
  if (currentIndex === 1) {
    const desc = Math.min(localProgress / 0.5, 1);
    if (last.aboutDescOpacity !== desc) {
      aboutDesc.style.opacity = desc;
      last.aboutDescOpacity = desc;
    }
    let epic = (localProgress - 0.3) / 0.5;
    epic = clamp01(epic);
    if (last.aboutEpicOpacity !== epic) {
      aboutEpic.style.opacity = epic;
      last.aboutEpicOpacity = epic;
    }
  }

  // ===== PHASED BLACKOUT driven by HyperSpeed position =====
  const enterSpan = 1.0 * vh; // 0→1 as top goes vh→0
  const exitSpan  = 0.6 * vh; // 1→0 as bottom goes 0→vh

  const rampUp   = (x, span) => clamp01(1 - x / span);  // 0→1 as x: span→0
  const rampDown = (x, span) => clamp01(x / span);      // 1→0 as x: 0→span

  let blackout = 0;

  if (!onHyperScreen) {
    blackout = 0;
  } else if (hyperRect.top > 0 && hyperRect.top <= vh) {
    // entering from below
    blackout = rampUp(hyperRect.top, enterSpan);
  } else if (hyperRect.top <= 0 && hyperRect.bottom >= vh) {
    // fully covering
    blackout = 1;
  } else if (hyperRect.bottom > 0 && hyperRect.bottom < vh) {
    // exiting upward
    blackout = rampDown(hyperRect.bottom, exitSpan);
  }

  // Apply blackout to dark overlay
  if (last.darkFadeOpacity !== blackout) {
    darkFade.style.opacity = blackout;
    last.darkFadeOpacity = blackout;
  }

  // Show/hide hyper video only when needed
  if (window.innerWidth <= 768) {
    hyperVid.style.display = 'none';
    hyperWrap.style.display = 'none';
  } else {
    const wantDisplay = blackout > 0;
    const targetDisplay = wantDisplay ? 'block' : 'none';
    if (last.hyperDisplay !== targetDisplay) {
      hyperVid.style.display = targetDisplay;
      last.hyperDisplay = targetDisplay;
    }
    const vidOpacity = wantDisplay ? (blackout < 0.02 ? 0 : blackout) : 0;
    if (last.hyperOpacity !== vidOpacity) {
      hyperVid.style.opacity = vidOpacity;
      last.hyperOpacity = vidOpacity;
    }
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
  const proj = document.querySelector('.carousel-container');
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
