const track = document.querySelector(".casestudy-carousel-track");
let slides = Array.from(track.children);
const nextBtn = document.querySelector(".casestudy-carousel-btn.next");
const prevBtn = document.querySelector(".casestudy-carousel-btn.prev");

let index = Math.floor(slides.length / 2); // 👈 START IN THE MIDDLE

function getSlideWidth() {
  const slide = slides[0];
  const style = getComputedStyle(track);
  const gap = parseFloat(style.gap || 0);
  return slide.getBoundingClientRect().width + gap;
}

function getOffset() {
  const container = track.parentElement;
  const containerWidth = container.getBoundingClientRect().width;
  const slideWidth = getSlideWidth();
  return (containerWidth - slideWidth) / 2;
}

function updateCarousel() {
  const slideWidth = getSlideWidth();
  const offset = getOffset();
  track.style.transition = 'transform 0.5s ease';
  track.style.transform = `translateX(calc(-${index * slideWidth}px + ${offset}px))`;
}

function wrapAround() {
  const slideWidth = getSlideWidth();
  const offset = getOffset();

  if (index === slides.length) {
    track.style.transition = 'none';
    track.style.transform = `translateX(${offset}px)`;
    index = 0;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        updateCarousel();
      });
    });
  }

  if (index < 0) {
    index = slides.length - 1;
    track.style.transition = 'none';
    track.style.transform = `translateX(calc(-${index * slideWidth}px + ${offset}px))`;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        updateCarousel();
      });
    });
  }
}

nextBtn.addEventListener("click", () => {
  index++;
  updateCarousel();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") {
    index++;
    updateCarousel();
  }
});

prevBtn.addEventListener("click", () => {
  index--;
  updateCarousel();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") {
    index--;
    updateCarousel();
  }
});

track.addEventListener("transitionend", wrapAround);
window.addEventListener("resize", updateCarousel);
updateCarousel(); // 👈 now starts centered!

window.addEventListener("load", () => {
  if (window.innerWidth > 768){updateCarousel();}
});