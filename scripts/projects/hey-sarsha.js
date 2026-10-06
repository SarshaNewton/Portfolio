/* ==========================================================================
   FIELD NOTES
   ========================================================================== */

const fieldNote =
    document.getElementById("field-note");

const fieldNotes = [
    "Believes in bold design choices. Sometimes too bold.",
    "Will redesign things nobody asked her to redesign.",
    "Frequently found staring at CSS after midnight.",
    "Has been known to put NFC chips inside tiny acrylic people.",
    "Hates coffee. Absolutely despises it. Will not drink it. Will not touch it. Will not even look at it.",
    "Passionate about 0.5 black gel ink pilot pens.",
    "Believes water has a taste and are not all created equal.",
    "Will drink coffee if all nighter is required. Will complain about it.",
    "Strong preference for things that feel intentional.",
    "Has a dangerous relationship with the phrase 'while I'm here...'.",
    "Has been known to overengineer things purely because it would be cooler.",
    "Has a thing for thocky keyboards and mechanical switches.",
];

let fieldNoteIndex = 0;

if (fieldNote) {

    async function rotateFieldNotes() {

        while (true) {

            await typeText(
                fieldNote,
                fieldNotes[fieldNoteIndex],
                18
            );

            /*
             * Leave the completed note visible
             * before typing the next one.
             */
            await new Promise(resolve =>
                setTimeout(resolve, 4000)
            );

            fieldNoteIndex =
                (fieldNoteIndex + 1) %
                fieldNotes.length;
        }
    }

    rotateFieldNotes();

    function typeText(element, text, speed = 22) {
        return new Promise(resolve => {
            element.textContent = "";
            element.classList.add("typing");

            let index = 0;

            const interval = setInterval(() => {
                element.textContent += text[index];
                index++;

                if (index >= text.length) {
                    clearInterval(interval);

                    element.classList.remove("typing");

                    resolve();
                }
            }, speed);
        });
    }
}

/* ==========================================================================
   SECRET TOKEN FILE
   ========================================================================== */
const secretTrigger =
    document.getElementById("secret-trigger");
const secretFile =
    document.getElementById("secret-file");
if (secretTrigger && secretFile) {
    secretTrigger.addEventListener(
        "click",
        () => {
            const isOpen =
                secretTrigger.getAttribute(
                    "aria-expanded"
                ) === "true";
            secretTrigger.setAttribute(
                "aria-expanded",
                String(!isOpen)
            );
            secretFile.hidden =
                isOpen;
            const actionText =
                secretTrigger.querySelector(
                    "span:last-child"
                );
            if (actionText) {
                actionText.textContent =
                    isOpen
                        ? "Inspect Token +"
                        : "Close File ×";
            }
        }
    );
}
/* ==========================================================================
   MINI SARSHA POINTER PARALLAX
   ========================================================================== */
const miniSarsha =
    document.querySelector(
        ".mini-sarsha-image"
    );
const miniSarshaContainer =
    document.querySelector(
        ".mini-sarsha-image-container"
    );
if (
    miniSarsha &&
    miniSarshaContainer &&
    window.matchMedia(
        "(pointer: fine)"
    ).matches
) {
    miniSarshaContainer.addEventListener(
        "mousemove",
        (event) => {
            const bounds =
                miniSarshaContainer
                    .getBoundingClientRect();
            const x =
                (
                    event.clientX -
                    bounds.left
                ) /
                bounds.width -
                0.5;
            const y =
                (
                    event.clientY -
                    bounds.top
                ) /
                bounds.height -
                0.5;
            miniSarsha.style.animation =
                "none";
            miniSarsha.style.transform =
                `
                translate(
                    ${x * 12}px,
                    ${y * 12}px
                )
                rotate(${x * 2}deg)
                `;
        }
    );
    miniSarshaContainer.addEventListener(
        "mouseleave",
        () => {
            miniSarsha.style.transform = "";
            miniSarsha.style.animation =
                "";
        }
    );
}
/* ==========================================================================
   MOBILE DEVICE TILT
   ========================================================================== */
if (
    miniSarsha &&
    window.DeviceOrientationEvent
) {
    window.addEventListener(
        "deviceorientation",
        (event) => {
            /*
             Avoid doing anything when
             orientation data is unavailable.
            */
            if (
                event.gamma === null ||
                event.beta === null
            ) {
                return;
            }
            const x =
                Math.max(
                    -1,
                    Math.min(
                        1,
                        event.gamma / 30
                    )
                );
            const y =
                Math.max(
                    -1,
                    Math.min(
                        1,
                        event.beta / 45
                    )
                );
            miniSarsha.style.transform =
                `
                translate(
                    ${x * 7}px,
                    ${y * 5}px
                )
                rotate(${x * 1.5}deg)
                `;
        },
        true
    );
}