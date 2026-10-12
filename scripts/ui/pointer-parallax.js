
export function initPointerParallax() {
    const containers = document.querySelectorAll(".parallax-container");

    const clamp = (value, min, max) =>
        Math.max(min, Math.min(max, value));

    const finePointer = window.matchMedia("(pointer: fine)").matches;

    containers.forEach(container => {
        const image = container.querySelector(".parallax-image");

        if (!image) return;

        // DESKTOP — POINTER PARALLAX
        if (finePointer) {
            container.addEventListener("mousemove", event => {
                const bounds = container.getBoundingClientRect();

                const x =
                    (event.clientX - bounds.left) / bounds.width - 0.5;

                const y =
                    (event.clientY - bounds.top) / bounds.height - 0.5;

                image.style.transform = `
                    translate(${x * 12}px, ${y * 12}px)
                    rotate(${x * 2}deg)
                `;
            });

            container.addEventListener("mouseleave", () => {
                image.style.transform = "";
            });
        }
    });

    // MOBILE — DEVICE ORIENTATION
    if (!finePointer && "DeviceOrientationEvent" in window) {
        let initialBeta = null;
        let initialGamma = null;

        window.addEventListener("deviceorientation", event => {
            if (event.beta == null || event.gamma == null) return;

            if (initialBeta === null) initialBeta = event.beta;
            if (initialGamma === null) initialGamma = event.gamma;

            const x = clamp(
                (event.gamma - initialGamma) / 30, -1, 1
            );

            const y = clamp(
                (event.beta - initialBeta) / 45, -1, 1
            );

            containers.forEach(container => {
                const image = container.querySelector(".parallax-image");
                if (!image) return;

                image.style.transform = `
                    translate(${x * 12}px, ${y * 12}px)
                    rotate(${x * 2}deg)
                `;
            });
        });
    }
}
