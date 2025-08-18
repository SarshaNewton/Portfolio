  const overlay = document.getElementById('zoomed');
  const thumb = document.getElementById('wireframe');
  const pictures =  document.getElementsByClassName('zoomable');
  const zoomedImage = document.getElementById('zoomed-image');

  // Show overlay on click
  Array.from(pictures).forEach(element => {
    element.addEventListener('click', () => {
      overlay.style.display = 'flex';
      zoomedImage.src = element.src;
      zoomedImage.alt = element.alt;
    });
  });


  // Hide overlay when clicked
  overlay.addEventListener('click', () => {
    overlay.style.display = 'none';
  });
  
  // Hide overlay when Escape key is pressed
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      overlay.style.display = 'none';
    }
  });