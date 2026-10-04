export function initSectionLock() {
    console.log("INIT SECTION LOCK");
    const lockedSections = document.querySelectorAll(".locked-section");

    if (!lockedSections.length) return;
    lockedSections.forEach(section => {
        const overlay = section.querySelector(".section-lock-overlay");

        if (!overlay) return;

        overlay.addEventListener("click", () => {
            console.log("UNLOCK CLICKED");
            section.classList.add("unlocking");
            setTimeout(() => {
                section.classList.remove("unlocking");
                section.classList.add("unlocked");
            }, 500);
        });
    });
}