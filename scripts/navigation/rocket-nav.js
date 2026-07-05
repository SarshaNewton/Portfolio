(() => {
  const rocket = document.querySelector('.resume-timeline-rocket');
  const resumeContainer = document.getElementById('resume-container');
  const spine = document.querySelector('.resume-timeline');

  if (!rocket || !resumeContainer || !spine) return;

  let isDragging = false;
  let pointerId = null;
  let grabOffsetY = 0; // where you grabbed the rocket (so it doesn't jump)

  function clamp(val, min, max){ return Math.max(min, Math.min(val, max)); }

  function setRocketTop(offsetY){
    const maxY = spine.offsetHeight - rocket.offsetHeight;
    const clamped = clamp(offsetY, 0, maxY);
    rocket.style.top = clamped + 'px';

    // Update scroll to match position
    const maxScroll = resumeContainer.scrollHeight - resumeContainer.clientHeight;
    const progress = maxY > 0 ? (clamped / maxY) : 0;
    resumeContainer.scrollTop = progress * maxScroll;
  }

  // ----- Drag start (mouse/touch/pen) -----
  rocket.addEventListener('pointerdown', (e) => {
    pointerId = e.pointerId;
    rocket.setPointerCapture(pointerId);
    isDragging = true;

    // Prevent page text selection / scrolling during drag
    document.body.style.userSelect = 'none';

    // Where inside the rocket did we grab?
    const rocketRect = rocket.getBoundingClientRect();
    grabOffsetY = e.clientY - rocketRect.top;
  });

  // ----- Drag move -----
  rocket.addEventListener('pointermove', (e) => {
    if (!isDragging || e.pointerId !== pointerId) return;

    const spineRect = spine.getBoundingClientRect();
    const offsetY = (e.clientY - spineRect.top) - grabOffsetY;

    // Prevent the page from scrolling while dragging on touch
    e.preventDefault();
    setRocketTop(offsetY);
  });

  // ----- Drag end / cancel -----
  function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    document.body.style.userSelect = '';
    try { rocket.releasePointerCapture(pointerId); } catch {}
    pointerId = null;
  }
  rocket.addEventListener('pointerup', endDrag);
  rocket.addEventListener('pointercancel', endDrag);
  window.addEventListener('blur', endDrag);

  // ----- Scroll sync (when user scrolls the list normally) -----
  resumeContainer.addEventListener('scroll', () => {
    if (isDragging) return; // don't override while dragging
    const maxScroll = resumeContainer.scrollHeight - resumeContainer.clientHeight;
    const progress = maxScroll > 0 ? (resumeContainer.scrollTop / maxScroll) : 0;
    const maxY = spine.offsetHeight - rocket.offsetHeight;
    rocket.style.top = (progress * maxY) + 'px';
  }, { passive: true });

  // ----- Recompute on resize (heights may change) -----
  window.addEventListener('resize', () => {
    // Reposition rocket to current scroll position after layout changes
    const maxScroll = resumeContainer.scrollHeight - resumeContainer.clientHeight;
    const progress = maxScroll > 0 ? (resumeContainer.scrollTop / maxScroll) : 0;
    const maxY = spine.offsetHeight - rocket.offsetHeight;
    rocket.style.top = (progress * maxY) + 'px';
  });
})();
