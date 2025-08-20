const player = document.getElementById('scroll-prompt');
const mq = window.matchMedia("(max-width: 768px)");

function handleChange(e) {
    if (e.matches) {
    // Mobile animation
    player.load("Assets/swipeup.json");
    } else {
    // Desktop animation
    player.load("Assets/mousescroll.json");
    }
}

// Run on load
handleChange(mq);
// Run on resize
mq.addEventListener("change", handleChange);