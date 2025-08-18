const track = document.querySelector('.carousel-track');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');
const items = Array.from(track.children);

let currentIndex = 0;
const itemsPerView = window.innerWidth <= 768 ? 1 : 3;
const totalSlides = items.length;

function updateCarousel() {
  const offset = (100 / itemsPerView) * currentIndex;
  track.style.transform = `translateX(-${offset}%)`;

  // Remove old center class
  items.forEach(item => item.classList.remove('center'));

  // Determine new center index
  let centerIndex = currentIndex + 1; // middle of 3
  if (centerIndex >= totalSlides) centerIndex -= totalSlides;

  // Add center class
  items[centerIndex].classList.add('center');
}

// Next
nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % totalSlides;
  updateCarousel();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateCarousel();
  }
});

// Prev
prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
  updateCarousel();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateCarousel();
  }
});

// Initialize
updateCarousel();
