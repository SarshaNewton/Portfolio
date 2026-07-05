/* ========= ABOUT micro-prompt: fade in after 8s idle whenever About is visible ========= */
(() => {
  const prompt = document.getElementById('about-scroll-prompt');
  const about  = document.getElementById('about-me'); // inner About content per your HTML
  if (!prompt || !about) return;

  const IDLE_MS = 8000;
  let timer = null;
  let showing = false;

  const inView = (el) => {
    const r = el.getBoundingClientRect();
    return r.top < window.innerHeight && r.bottom > 0;
  };

  const fadeIn  = () => { prompt.style.transition = 'opacity 0.5s ease';  prompt.style.opacity = '1'; showing = true; };
  const fadeOut = () => { prompt.style.transition = 'opacity 0.35s ease'; prompt.style.opacity = '0'; showing = false; };

  const clearIdle = () => { if (timer) { clearTimeout(timer); timer = null; } };

  function scheduleIdle() {
    clearIdle();
    // only schedule if About is actually visible and prompt not already showing
    if (inView(about) && !showing) {
      timer = setTimeout(() => {
        // re-check at fire time
        if (inView(about) && !showing) fadeIn();
        timer = null;
      }, IDLE_MS);
    }
  }

  function evaluate() {
    if (!inView(about)) {
      clearIdle();
      fadeOut();
      return;
    }
    // About visible: if not showing, (re)schedule idle timer
    if (!showing) scheduleIdle();
  }

  // Hide on first user movement once visible; also reset idle when moving in About
  function onActivity() {
    if (showing) {
      fadeOut();
    } else if (inView(about)) {
      // user is active inside About; restart idle countdown
      scheduleIdle();
    }
  }

  // Kickoff + listeners
  evaluate();
  window.addEventListener('scroll',  () => { evaluate(); onActivity(); }, { passive: true });
  window.addEventListener('resize',  evaluate, { passive: true });
  window.addEventListener('pointerdown', onActivity);
})();

/* ======== GAP overlay: show after 4s only when BETWEEN Projects & About (once per session, not in Hero) ======== */
(() => {
  const pagePrompt   = document.getElementById('page-prompt'); // full-page overlay
  const projectsWrap = document.getElementById('projects-container');
  const aboutCore    = document.getElementById('about-me');
  const hero         = document.getElementById('hero-content');
  if (!pagePrompt || !projectsWrap || !aboutCore || !hero) return;

  // Core carousel area (not entire wrapper height)
  const projectsCore =
    projectsWrap.querySelector('.home-carousel-track-container') ||
    projectsWrap.querySelector('.home-carousel-container') ||
    projectsWrap.firstElementChild;

  if (!projectsCore) return;

  const SESSION_KEY = 'pagePromptSeen';
  let seen = sessionStorage.getItem(SESSION_KEY) === '1';
  let idleTimer = null;
  const IDLE_MS = 4000;  // wait while in the “gap”
  const RATIO   = 0.25;  // % visible to count as "in view"

  const isVisible = (el, ratio = RATIO) => {
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const h = Math.max(r.height, 1);
    const visiblePx = Math.min(vh, r.bottom) - Math.max(0, r.top);
    const visRatio = Math.max(0, Math.min(visiblePx / h, 1));
    return visRatio >= ratio;
  };

  const show = () => {
    pagePrompt.style.transition = 'opacity 0.35s ease';
    pagePrompt.style.opacity = '1';
    pagePrompt.style.pointerEvents = 'none';
  };
  const hide = () => {
    pagePrompt.style.transition = 'opacity 0.25s ease';
    pagePrompt.style.opacity = '0';
  };

  const clearIdle = () => { if (idleTimer) { clearTimeout(idleTimer); idleTimer = null; } };

  function scheduleIfGap() {
    if (seen || idleTimer) return;
    idleTimer = setTimeout(() => {
      const inProj  = isVisible(projectsCore);
      const inAbout = isVisible(aboutCore);
      const inHero  = isVisible(hero, 0.15); // if hero is even ~15% visible, cancel
      if (!inProj && !inAbout && !inHero) {
        show();
        seen = true;
        sessionStorage.setItem(SESSION_KEY, '1');
      }
      idleTimer = null;
    }, IDLE_MS);
  }

  function evaluate() {
    const inProj  = isVisible(projectsCore);
    const inAbout = isVisible(aboutCore);
    const inHero  = isVisible(hero, 0.15);

    if (!inProj && !inAbout && !inHero) {
      scheduleIfGap();
    } else {
      clearIdle();
      hide();
    }
  }

  evaluate();
  window.addEventListener('scroll', evaluate, { passive: true });
  window.addEventListener('resize', evaluate, { passive: true });
})();
