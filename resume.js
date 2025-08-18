(() => {
  const stars = document.querySelectorAll('.star');
  const resumeContainer = document.getElementById('resume-container');
  const spine = document.getElementById('spine');

  const defaultStar = "Assets/starwhite.png";
  const activeStar  = "Assets/starpink.png";

  // Position stars based on sections
  stars.forEach(star => {
    const targetId = star.getAttribute('data-target');
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      const sectionTop = targetSection.offsetTop;
      const maxScroll = resumeContainer.scrollHeight - resumeContainer.clientHeight;
      const progress = sectionTop / maxScroll;

      const spineHeight = spine.offsetHeight;
      const starTop = progress * (spineHeight - 20);

      star.style.top = starTop + "px";
    }

    // Smooth scroll on click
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

  // Highlight the active star while scrolling
  resumeContainer.addEventListener("scroll", () => {
  const scrollY = resumeContainer.scrollTop;
  const containerHeight = resumeContainer.clientHeight;

  stars.forEach(star => {
    const targetId = star.getAttribute('data-target');
    const targetSection = document.getElementById(targetId);
    const starImg = star.querySelector('img');

    const sectionTop = targetSection.offsetTop;
    const sectionBottom = sectionTop + targetSection.offsetHeight;

    // check if scroll is within this section
    if (scrollY + containerHeight / 2 >= sectionTop && scrollY + containerHeight / 2 < sectionBottom) {
      starImg.src = activeStar;
    } else {
      starImg.src = defaultStar;
    }
  });
});

})();
