document.addEventListener("DOMContentLoaded", () => {
  const track   = document.querySelector(".case-study-carousel-track");
  const nextBtn = document.querySelector(".case-study-carousel-btn.next");
  const prevBtn = document.querySelector(".case-study-carousel-btn.prev");
  if (!track || track.dataset.initialized === "1") return;

  const container = track.parentElement;

  // Wait until container has width
  const whenVisible = (el) => new Promise(res => {
    const ready = () => el.getBoundingClientRect().width > 0;
    if (ready()) return res();
    const ro = new ResizeObserver(() => { if (ready()) { ro.disconnect(); res(); }});
    ro.observe(el);
  });

  // Wait for all images inside the ORIGINAL slides to load
  const waitImages = (scope) => {
    const imgs = Array.from(scope.querySelectorAll(":scope > .case-study-carousel-slide:not(.clone) img"));
    if (imgs.length === 0) return Promise.resolve(); // no imgs to wait for
    const one = (img) => new Promise(r => {
      if (img.complete && img.naturalWidth > 0) return r();
      img.addEventListener("load", r, { once: true });
      img.addEventListener("error", r, { once: true }); // still continue
    });
    return Promise.all(imgs.map(one)).then(() => {});
  };

  (async function start() {
    await whenVisible(container);
    await waitImages(track);              // <-- ensure content exists before cloning
    init();                               
  })();

  function init() {
    if (track.dataset.initialized === "1") return;
    track.dataset.initialized = "1";

    // clear any old clones (hot reload safety)
    track.querySelectorAll(":scope > .clone").forEach(n => n.remove());

    const originals = Array.from(track.querySelectorAll(":scope > .case-study-carousel-slide:not(.clone)"));
    const N = originals.length;
    if (!N) return;

    // Clone both ends (no aria-hidden)
    for (let i = N - 1; i >= 0; i--) {
      const c = originals[i].cloneNode(true);
      c.classList.add("clone");
      track.insertBefore(c, track.firstChild);
    }
    for (let i = 0; i < N; i++) {
      const c = originals[i].cloneNode(true);
      c.classList.add("clone");
      track.appendChild(c);
    }

    let index = N; // first ORIGINAL
    const metrics = { slideWidth: 0, offset: 0 };
    let lastT = "translateX(0px)";

    function measure() {
      const ref = originals[0];
      const w  = ref.getBoundingClientRect().width || 320; // fallback
      const gap = parseFloat(getComputedStyle(track).gap || "0") || 0;
      const cw  = container.getBoundingClientRect().width || 0;
      if (cw <= 0) return false;
      metrics.slideWidth = w + gap;
      metrics.offset = (cw - (w + gap)) / 2;
      return metrics.slideWidth > 0;
    }

    function applyTransform(withTransition = true) {
      if (!metrics.slideWidth && !measure()) {
        track.style.transition = "none";
        track.style.transform = lastT;
        return;
      }
      const tx = -(index * metrics.slideWidth) + metrics.offset;
      lastT = `translateX(${tx}px)`;
      track.style.transition = withTransition ? "transform 0.5s ease" : "none";
      track.style.transform = lastT;
    }

    function relocateIfNeeded() {
      if (index >= N * 2) { index -= N; applyTransform(false); void track.offsetHeight; }
      else if (index < N) { index += N; applyTransform(false); void track.offsetHeight; }
    }

    function next() { index++; applyTransform(true); setTimeout(relocateIfNeeded, 550); }
    function prev() { index--; applyTransform(true); setTimeout(relocateIfNeeded, 550); }

    nextBtn?.addEventListener("click", next);
    prevBtn?.addEventListener("click", prev);
    document.addEventListener("keydown", e => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft")  prev();
    });

    track.addEventListener("transitionend", relocateIfNeeded);
    track.addEventListener("transitioncancel", relocateIfNeeded);

    const ro = new ResizeObserver(() => { if (measure()) applyTransform(false); });
    ro.observe(container);
    originals.forEach(s => ro.observe(s));

    // First paint
    measure(); applyTransform(false);
  }
});
