(() => {
  const stars = document.querySelectorAll('.resume-timeline-marker');
  const resumeContainer = document.getElementById('resume-container');
  const spine = document.querySelector('.resume-timeline');
  const download = document.querySelector('.resume-download');

  if (!resumeContainer || !spine) return;

  const defaultStar = "assets/icons/utilities/star-white.webp";
  const activeStar  = "assets/icons/utilities/star-pink.webp";

  // --- helpers ---
  const clamp = (v, min, max) => Math.max(min, Math.min(v, max));
  const debounce = (fn, ms=120) => {
    let t; return (...args) => { clearTimeout(t); t = setTimeout(()=>fn(...args), ms); };
  };

  function getMaxScroll() {
    return Math.max(0, resumeContainer.scrollHeight - resumeContainer.clientHeight);
  }

  function positionStars() {
    const spineHeight = spine.offsetHeight || 0;
    const railTravel = Math.max(0, spineHeight - 20); // 20px safety like your code
    const maxScroll = getMaxScroll();

    stars.forEach(star => {
      const targetId = star.getAttribute('data-target');
      const targetSection = document.getElementById(targetId);
      if (!targetSection) return;

      // If sections are inside resumeContainer, offsetTop works;
      // If not, compute relativeTop manually:
      let sectionTop = targetSection.offsetTop;
      // alt (if needed): sectionTop = targetSection.getBoundingClientRect().top - resumeContainer.getBoundingClientRect().top + resumeContainer.scrollTop;

      const progress = maxScroll > 0 ? (sectionTop / maxScroll) : 0;
      const starTop = clamp(progress * railTravel, 0, railTravel);

      star.style.top = `${starTop}px`;
    });

    // After repositioning, refresh highlights once
    highlightActive();
  }

  function highlightActive() {
    const scrollY = resumeContainer.scrollTop;
    const containerHeight = resumeContainer.clientHeight;

    stars.forEach(star => {
      const targetId = star.getAttribute('data-target');
      const targetSection = document.getElementById(targetId);
      if (!targetSection) return;

      const starImg = star.querySelector('img');
      const sectionTop = targetSection.offsetTop;
      const sectionBottom = sectionTop + targetSection.offsetHeight;

      const cursor = scrollY + containerHeight / 2;
      if (cursor >= sectionTop && cursor < sectionBottom) {
        if (starImg && starImg.src.indexOf(activeStar) === -1) starImg.src = activeStar;
      } else {
        if (starImg && starImg.src.indexOf(defaultStar) === -1) starImg.src = defaultStar;
      }
    });
  }

  // --- initial star click wiring (unchanged) ---
  stars.forEach(star => {
    star.addEventListener('click', () => {
      const targetId = star.getAttribute('data-target');
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        resumeContainer.scrollTo({
          top: targetSection.offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });

  // --- scroll highlight (unchanged) ---
  resumeContainer.addEventListener("scroll", () => {
    highlightActive();
  }, { passive: true });

  // --- download (unchanged placeholder) ---
  if (download) {
    download.addEventListener('click', function() {
      const fileUrl = 'assets/pdfs/SarshaNewtonResume.pdf';
      const fileName = 'Sarsha Newton Resume.pdf';
      const a = document.createElement('a');
      a.href = fileUrl;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    });
  }

  // --- responsiveness & dynamic layout hooks ---
  const debouncedPosition = debounce(positionStars, 80);

  // 1) Window resize
  window.addEventListener('resize', debouncedPosition);

  // 2) Container resize (content changes, breakpoints, etc.)
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(debouncedPosition);
    ro.observe(resumeContainer);
    ro.observe(spine);
    // Observe each target section too (in case their height/content changes)
    stars.forEach(star => {
      const targetId = star.getAttribute('data-target');
      const el = document.getElementById(targetId);
      if (el) ro.observe(el);
    });
  }

  // 3) Fonts loading can shift layout
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(positionStars);
  }

  // 4) Images inside the container can shift layout
  resumeContainer.querySelectorAll('img').forEach(img => {
    if (!img.complete) img.addEventListener('load', debouncedPosition, { once: true });
  });

  // 5) As a last resort, observe DOM mutations (optional; comment out if not needed)
  // const mo = new MutationObserver(debouncedPosition);
  // mo.observe(resumeContainer, { childList: true, subtree: true, attributes: true, characterData: false });

  // Kick off once layout is painted
  requestAnimationFrame(positionStars);
})();
