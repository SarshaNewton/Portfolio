export function initMobileNav() {
    const toggle = document.querySelector("#mobile-menu-toggle");
    const panel = document.querySelector("#mobile-nav-panel");

    if (!toggle || !panel) return;

    toggle.addEventListener("click", () => {
        const isOpen = panel.classList.toggle("open");

        toggle.setAttribute("aria-expanded", isOpen);
        toggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    });

    document.addEventListener("click", event => {
        const clickedInsideMenu =
            panel.contains(event.target) ||
            toggle.contains(event.target);

        if (clickedInsideMenu) return;

        panel.classList.remove("open");

        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation");
    });
}