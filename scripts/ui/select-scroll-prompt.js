const player = document.querySelector('.scroll-prompt');
const mq = window.matchMedia("(max-width: 768px)");

function handleChange(e) {
    if (typeof customElements !== "undefined" && !customElements.get('lottie-player')) {
        return;
    }
    if (e.matches) {
        // Mobile animation
        for (const el of document.querySelectorAll('.scroll-prompt')) {
            if (typeof el.load === "function") {
                el.load("assets/lottie/utility/swipeup.json");
            }
            el.style.height = "100px";
        }
    } else {
        // Desktop animation
        for (const el of document.querySelectorAll('.scroll-prompt')) {
            if (typeof el.load === "function") {
                el.load("assets/lottie/utility/scrollwitharrow.json");
            }
            el.style.height = "125px";
        }
    }
}

// Run after the lottie custom element is ready.
const runWhenReady = () => {
    handleChange(mq);
    mq.addEventListener("change", handleChange);
};

if (typeof customElements !== "undefined" && customElements.whenDefined) {
    customElements.whenDefined('lottie-player').then(runWhenReady);
} else {
    runWhenReady();
}