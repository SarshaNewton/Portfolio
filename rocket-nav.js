(() => {
  const rocket = document.getElementById('nav-rocket');
  const resumeContainer = document.getElementById('resume-container');
  const spine = document.getElementById('spine');

  let isDragging = false;

  // ---- DRAGGING ----
  rocket.addEventListener("mousedown", (e) => {
    isDragging = true;
    document.body.style.userSelect = "none"; // prevent text highlighting
  });

  window.addEventListener("mousemove", (e) => {
    if (!isDragging) return;

    const spineRect = spine.getBoundingClientRect();
    const rocketHeight = rocket.offsetHeight;

    // mouse Y relative to spine
    let offsetY = e.clientY - spineRect.top - rocketHeight / 2;

    // clamp inside spine
    offsetY = Math.max(0, Math.min(offsetY, spine.offsetHeight - rocketHeight));

    // move rocket
    rocket.style.top = offsetY + "px";

    // convert rocket position → scroll progress
    const progress = offsetY / (spine.offsetHeight - rocketHeight);
    const maxScroll = resumeContainer.scrollHeight - resumeContainer.clientHeight;
    resumeContainer.scrollTop = progress * maxScroll;
  });

  window.addEventListener("mouseup", () => {
    isDragging = false;
    document.body.style.userSelect = "";
  });

  // ---- SCROLL SYNC ----
  resumeContainer.addEventListener("scroll", () => {
    if (isDragging) return; // don’t override while dragging

    const maxScroll = resumeContainer.scrollHeight - resumeContainer.clientHeight;
    const progress = resumeContainer.scrollTop / maxScroll;

    const rocketPath = spine.offsetHeight - rocket.offsetHeight;
    rocket.style.top = (progress * rocketPath) + "px";
  });
})();
