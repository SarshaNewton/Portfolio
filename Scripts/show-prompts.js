(() => {
  const aboutScrollPrompt = document.getElementById('about-scroll-prompt');
  const about = document.getElementById('about-me');

  if (!about || !aboutScrollPrompt) return; // failsafe

  const sessionKey = 'aboutPromptHidden';
  const seen = sessionStorage.getItem(sessionKey);
  let hasShown = false; // to prevent repeat setTimeouts

  function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom > 0;
  }

  function fadeInPrompt() {
    aboutScrollPrompt.style.transition = 'opacity 0.5s ease';
    aboutScrollPrompt.style.opacity = '1';
  }

  function fadeOutPrompt() {
    aboutScrollPrompt.style.transition = 'opacity 0.5s ease';
    aboutScrollPrompt.style.opacity = '0';
    sessionStorage.setItem(sessionKey, 'true');
  }

  function onScrollAfterFadeIn() {
    // As soon as user scrolls (after fade in), fade it out and stop listening
    fadeOutPrompt();
    window.removeEventListener('scroll', onScrollAfterFadeIn);
  }

  function checkAndStartTimer() {
    if (seen || hasShown) return;

    if (isElementInViewport(about)) {
      hasShown = true;
      setTimeout(() => {
        fadeInPrompt();
        // Once visible, listen for scroll to fade out
        window.addEventListener('scroll', onScrollAfterFadeIn);
      }, 8000);

      window.removeEventListener('scroll', checkAndStartTimer);
    }
  }

  // Check once on load, and again on scroll
  checkAndStartTimer();
  window.addEventListener('scroll', checkAndStartTimer);
})();
