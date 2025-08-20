(() => {
  const nav = document.getElementById('nav');
  const links = Array.from(nav.querySelectorAll('a'));
  const activeAnchor = links.find(a => a.querySelector('.nav-item-active'));
  if (activeAnchor) activeAnchor.classList.add('is-active-link');
  const div = activeAnchor.querySelector('div');
  const chevron = div.querySelector('.chevron');

  const COMPACT_BP = 425;

  // popover
  const pop = document.createElement('div');
  pop.className = 'nav-popover';
  document.body.appendChild(pop);

  // ---- NEW: shared surface ----
  let surface = null;

 function ensureSurface() {
    // recreate if missing OR not in the document anymore
    if (!surface || !document.body.contains(surface)) {
      surface = document.createElement('div');
      surface.className = 'nav-surface';
      document.body.appendChild(surface);
    }
    return surface;
  }

function updateSurface(){
  if (!surface) return;
  const navRect = nav.getBoundingClientRect();
  const popRect = pop.getBoundingClientRect();
  const gutter = 0; // Same as CSS
  surface.style.left = `${gutter}px`;
  surface.style.right = `${gutter}px`;
  surface.style.bottom = `${gutter}px`;
  surface.style.height = `${navRect.height + popRect.height + 1}px`;
}

// after opening:
requestAnimationFrame(updateSurface);

  function removeSurface() {
    if (surface && surface.parentNode) {
      surface.parentNode.removeChild(surface);
    }
    surface = null; // <-- IMPORTANT
  }
  // -----------------------------

  function setCompactMode(){
    if (window.innerWidth <= COMPACT_BP) nav.classList.add('is-compact');
    else { nav.classList.remove('is-compact'); closePopover(); }
  }

  function buildPopover(){
    pop.innerHTML = '';
    links.forEach(a => {
      if (a === activeAnchor) return;
      const clone = a.cloneNode(true);
      const lw = clone.querySelector('.lottie-wrapper');
      if (lw) lw.style.display = 'flex';
      pop.appendChild(clone);
    });
  }

  function openPopoverAt(anchor){
    buildPopover();

    // show off-screen to measure
    pop.style.left = '-9999px';
    pop.style.top  = '-9999px';
    pop.classList.add('open');

    const r = anchor.getBoundingClientRect();
    const popRect = pop.getBoundingClientRect();

    const left = r.left + r.width / 2;
    const top  = r.top - popRect.height;

    pop.style.left = `${left}px`;
    pop.style.top  = `${top}px`;
    pop.style.transform = 'translateX(-50%)';

    // --- NEW: show the shared surface and make nav transparent
    ensureSurface();
    updateSurface();
    nav.classList.add('compact-open');
    div.classList.add('compact-open');
    chevron.src = 'Assets/chevron-down.svg';

    const first = pop.querySelector('a');
    if (first) first.focus();
  }

  function closePopover(){
  pop.classList.remove('open');

  // if you added these anywhere on open, remove them here:
  document.body.classList.remove('nav-open');
  chevron.src = 'Assets/chevron-up.svg';
  nav.classList.remove('compact-open');
  div.classList.remove('compact-open');

  // if you created a backdrop/surface div, remove it:
  const surface = document.querySelector('.nav-surface');
  if (surface) surface.remove();

  // if you temporarily set styles on the nav, clear them:
  // nav.style.backdropFilter = '';
  // nav.style.background = '';
}


  function handleNavigate(e, anchor){
    e.preventDefault();
    closePopover();
    const url = new URL(anchor.href, window.location.href);
    if (url.pathname !== window.location.pathname) { window.location.href = url.href; return; }
    if (url.hash) {
      const target = document.querySelector(url.hash);
      if (target) { target.scrollIntoView({behavior:'smooth', block:'start'}); history.pushState(null,'',url.hash); return; }
      window.location.href = url.href; return;
    }
    window.location.href = url.href;
  }

  if (activeAnchor) {
    activeAnchor.addEventListener('click', (e) => {
      if (!nav.classList.contains('is-compact')) return;
      e.preventDefault();
      e.stopPropagation();
      if (pop.classList.contains('open')) closePopover();
      else openPopoverAt(activeAnchor);
    });
  }

  pop.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;

    // close & clean first
    closePopover();   // make sure this clears classes/backdrop (see B)

    // then navigate (force it so it always goes)
    setTimeout(() => { window.location.href = a.href; }, 0);
  });

  document.addEventListener('click', (e) => {
    if (!pop.classList.contains('open')) return;
    const withinNav = e.target.closest('#nav');
    const withinPop = e.target.closest('.nav-popover');
    if (!withinNav && !withinPop) closePopover();
  });

  window.addEventListener('resize', () => {
    setCompactMode();
    if (pop.classList.contains('open')) updateSurface();   // keep in sync
  }, { passive:true });

  window.addEventListener('scroll', () => {
    if (pop.classList.contains('open')) closePopover();
  }, { passive:true });

  setCompactMode();
})();
