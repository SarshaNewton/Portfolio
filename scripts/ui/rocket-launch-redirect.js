document.addEventListener("DOMContentLoaded", () => {
  const rocketVideo = document.getElementById("rocketVideo");
const aboutLinks = document.querySelectorAll('a[href="about.html"]'); // adjust selector if needed
  const KEY = "rocketPlayedThisSession"; // sessionStorage key

  const ensureRocketSource = () => {
    if (rocketVideo.querySelector('source')) return;
    const source = document.createElement('source');
    source.src = 'assets/videos/backgrounds/rocketlaunch.webm';
    source.type = 'video/webm';
    rocketVideo.appendChild(source);
  };

  aboutLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      // Only trigger once per session
      if (!sessionStorage.getItem(KEY)) {
        e.preventDefault();
        sessionStorage.setItem(KEY, "1");

        // Show + play rocket
        ensureRocketSource();
        rocketVideo.load();
        rocketVideo.style.display = "block";
        rocketVideo.currentTime = 0;
        rocketVideo.play().catch(() => {
          // if autoplay fails, just redirect
          console.error("Rocket not launched");
          window.location.href = link.href;
          
        });

        // Redirect when video ends
        rocketVideo.addEventListener("ended", () => {
          console.log("Rocket launched, redirecting...");  
          window.location.href = link.href;
        }, { once: true });

        // Safety: force redirect after X ms (in case video is too long)
        setTimeout(() => {
          if (rocketVideo.style.display === "block") {
            window.location.href = link.href;
          }
        }, 6000); // change 6000 to your desired ms
      }
    });
  });
});
