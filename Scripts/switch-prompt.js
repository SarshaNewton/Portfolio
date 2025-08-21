const player = document.querySelector('.scroll-prompt');
const mq = window.matchMedia("(max-width: 768px)");

function handleChange(e) {
    if (e.matches) {
        // Mobile animation
        for (const el of document.querySelectorAll('.scroll-prompt')) {
            el.load("Assets/swipeup.json");
        }
    } else {
        // Desktop animation
        for (const el of document.querySelectorAll('.scroll-prompt')) {
            el.load("Assets/mousescroll.json");
        }
    }
}

// Run on load
handleChange(mq);
// Run on resize
mq.addEventListener("change", handleChange);