(() => {
  const sentinel = document.getElementById('nav-sentinel');
  const nav = document.getElementById('nav');
  const menuDiv = document.getElementById('menu');
  if (!sentinel || !nav) return;

  function toggleNav() {
    const rect = sentinel.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom >= 0;
    if (inView) {
      nav.classList.add('nav-visible');
      menuDiv.classList.add('pop-out');
    } else {
      nav.classList.remove('nav-visible');
      menuDiv.classList.remove('pop-out');
    }
  }

   // Run on load
  toggleNav();

  // Scroll/resize
  window.addEventListener('scroll', toggleNav, { passive: true });
  window.addEventListener('resize', toggleNav);

  // When DOM is ready or resources loaded
  document.addEventListener('DOMContentLoaded', toggleNav);
  window.addEventListener('load', toggleNav);

  // 🔑 New: when URL hash changes (e.g. nav to #section)
  window.addEventListener('hashchange', () => {
    // hash navigation usually scrolls instantly → check next frame
    requestAnimationFrame(toggleNav);
  });

  // 🔑 Also check on popstate (browser back/forward)
  window.addEventListener('popstate', () => {
    requestAnimationFrame(toggleNav);
  });
})();