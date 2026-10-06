const heroTitle =
    document.querySelector("#hero-text h1");

if (
    heroTitle &&
    window.matchMedia("(pointer: fine)").matches
) {
    const words =
        heroTitle.textContent
            .trim()
            .split(/\s+/);

    heroTitle.textContent = "";

    words.forEach((word, wordIndex) => {
        const wordSpan =
            document.createElement("span");

        wordSpan.className =
            "hero-word";

        [...word].forEach(character => {
            const letter =
                document.createElement("span");

            letter.className =
                "hero-letter";

            letter.textContent =
                character;

            wordSpan.appendChild(letter);
        });

        heroTitle.appendChild(wordSpan);

        if (
            wordIndex <
            words.length - 1
        ) {
            heroTitle.appendChild(
                document.createTextNode(" ")
            );
        }
    });

    const letters =
        [...heroTitle.querySelectorAll(
            ".hero-letter"
        )];

    const states =
        letters.map(() => ({
            x: 0,
            y: 0,
            targetX: 0,
            targetY: 0
        }));

    const mouse = {
        x: 0,
        y: 0,
        active: false
    };

    const radius = 220;

    const strengthX = 24;
    const strengthY = 90;

    const neighborFalloff = 0.78;

    window.addEventListener(
        "mousemove",
        event => {
            mouse.x =
                event.clientX;

            mouse.y =
                event.clientY;

            mouse.active = true;

            let closestIndex = -1;
            let closestDistance = Infinity;

            letters.forEach(
                (letter, index) => {
                    const rect =
                        letter.getBoundingClientRect();

                    const centerX =
                        rect.left +
                        rect.width / 2;

                    const centerY =
                        rect.top +
                        rect.height / 2;

                    const distance =
                        Math.hypot(
                            mouse.x - centerX,
                            mouse.y - centerY
                        );

                    if (
                        distance <
                        closestDistance
                    ) {
                        closestDistance =
                            distance;

                        closestIndex =
                            index;
                    }
                }
            );

            letters.forEach(
                (letter, index) => {
                    const state =
                        states[index];

                    if (
                        closestDistance >
                        radius
                    ) {
                        state.targetX = 0;
                        state.targetY = 0;

                        return;
                    }

                    const rect =
                        letter.getBoundingClientRect();

                    const centerX =
                        rect.left +
                        rect.width / 2;

                    const centerY =
                        rect.top +
                        rect.height / 2;

                    const dx =
                        mouse.x -
                        centerX;

                    const dy =
                        mouse.y -
                        centerY;

                    const distance =
                        Math.max(
                            Math.hypot(dx, dy),
                            1
                        );

                    const proximity =
                        Math.max(
                            0,
                            1 -
                            closestDistance /
                            radius
                        );

                    const indexDistance =
                        Math.abs(
                            index -
                            closestIndex
                        );

                    const neighborForce =
                        Math.pow(
                            neighborFalloff,
                            indexDistance
                        );

                    state.targetX =
                        -(dx / distance) *
                        strengthX *
                        proximity *
                        neighborForce;

                    state.targetY =
                        -(dy / distance) *
                        strengthY *
                        proximity *
                        neighborForce;
                }
            );
        }
    );

    window.addEventListener(
        "mouseleave",
        () => {
            mouse.active = false;

            states.forEach(state => {
                state.targetX = 0;
                state.targetY = 0;
            });
        }
    );

    function animateLetters() {
        states.forEach(
            (state, index) => {
                state.x +=
                    (
                        state.targetX -
                        state.x
                    ) * 0.12;

                state.y +=
                    (
                        state.targetY -
                        state.y
                    ) * 0.12;

                letters[
                    index
                ].style.transform =
                    `translate(
                        ${state.x}px,
                        ${state.y}px
                    )`;
            }
        );

        requestAnimationFrame(
            animateLetters
        );
    }

    animateLetters();
}