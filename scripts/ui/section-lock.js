export function initSectionLock() {
    console.log("[SYS] Section locks activated.");
    const lockedSections = document.querySelectorAll(".locked-section");

    if (!lockedSections.length) return;
    lockedSections.forEach(section => {
        const overlay = section.querySelector(".section-lock-overlay");

        if (!overlay) return;

        overlay.addEventListener("click", () => {
            console.log("[SYS] WARNING: UNLOCKED SECTION DETECTED. THIS IS A SECURITY RISK!");
            section.classList.add("unlocking");
            setTimeout(() => {
                section.classList.remove("unlocking");
                section.classList.add("unlocked");
            }, 500);
        });
    });
}