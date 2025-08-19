(() => {
  const nav = document.getElementById('nav');
  const links = Array.from(nav.querySelectorAll('a'));
  const activeAnchor = links.find(a => a.querySelector('.nav-item-active'));
  if (activeAnchor) activeAnchor.classList.add('is-active-link');

  const COMPACT_BP = 425;

  // Create a body-level popover so it's never hidden by parents
  const pop = document.createElement('div');
  pop.className = 'nav-popover';
  document.body.appendChild(pop);

  function setCompactMode(){
    if (window.innerWidth <= COMPACT_BP) nav.classList.add('is-compact');
    else { nav.classList.remove('is-compact'); closePopover(); }
  }

  function buildPopover(){
    pop.innerHTML = '';
    links.forEach(a => {
      if (a === activeAnchor) return; // only other links
      const clone = a.cloneNode(true);
      const lw = clone.querySelector('.lottie-wrapper');
      if (lw) lw.style.display = 'flex';
      pop.appendChild(clone);
    });
  }

 function openPopoverAt(anchor){
  buildPopover();

  // Temporarily show to measure height
  pop.style.left = '-9999px';
  pop.style.top  = '-9999px';
  pop.classList.add('open');

  const r = anchor.getBoundingClientRect();
  const popRect = pop.getBoundingClientRect();
  const OFFSET = 8; // gap between pill and popover

  const left = r.left + r.width / 2;
  const top  = r.top - popRect.height - OFFSET;

  pop.style.left = `${left}px`;
  pop.style.top  = `${top}px`;
  pop.style.transform = 'translateX(-50%)';

  // focus first link for a11y
  const first = pop.querySelector('a');
  if (first) first.focus();
}


  function closePopover(){
    pop.classList.remove('open');
  }

  // Own navigation in compact mode (prevents default jump/scroll)
  function handleNavigate(e, anchor){
    e.preventDefault();
    closePopover();

    const url = new URL(anchor.href, window.location.href);

    // Different page → full navigation
    if (url.pathname !== window.location.pathname) {
      window.location.href = url.href;
      return;
    }
    // Same page + hash
    if (url.hash) {
      const target = document.querySelector(url.hash);
      if (target) {
        target.scrollIntoView({ behavior:'smooth', block:'start' });
        history.pushState(null, '', url.hash);
        return;
      }
      // Hash not on this page → navigate (e.g., index.html#section)
      window.location.href = url.href;
      return;
    }
    // Fallback
    window.location.href = url.href;
  }

  // Click: active pill toggles popover (compact only)
  if (activeAnchor) {
    activeAnchor.addEventListener('click', (e) => {
      if (!nav.classList.contains('is-compact')) return; // desktop: normal
      e.preventDefault(); // stop default anchor behavior
      e.stopPropagation(); // don't trigger document click
      if (pop.classList.contains('open')) closePopover();
      else openPopoverAt(activeAnchor);
    });
  }

  // Clicks inside popover → navigate via our handler
  pop.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    handleNavigate(e, a);
  });

  // Click outside to close
  document.addEventListener('click', (e) => {
    if (!pop.classList.contains('open')) return;
    const withinNav = e.target.closest('#nav');
    const withinPop = e.target.closest('.nav-popover');
    if (!withinNav && !withinPop) closePopover();
  });

  // Reposition/close on resize or scroll (layout changes)
  window.addEventListener('resize', () => {
    setCompactMode();
    if (pop.classList.contains('open') && activeAnchor) openPopoverAt(activeAnchor);
  }, { passive:true });

  window.addEventListener('scroll', () => {
    // If page scrolls, keep it simple: close the popover
    if (pop.classList.contains('open')) closePopover();
  }, { passive:true });

  // Init
  setCompactMode();
})();
