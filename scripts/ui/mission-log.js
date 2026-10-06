export function initMissionLog() {
    const cards = document.querySelectorAll('.project-card');
    const logBody = document.querySelector('.mission-log-body');

    if (!cards.length || !logBody) {
        return;
    }

    const MAX_LOG_ENTRIES = 30;

    let projectTimeouts = [];
    let currentProject = null;
    let logQueue = Promise.resolve();
    
    const ambientMessages = [
        'Scanning archive telemetry...',
        'Signal integrity nominal.',
        'Mission database synchronized.',
        'Operator presence detected.',
        'Awaiting further instructions...',
        'Archive systems standing by.',
        'Running background diagnostics...',
        'No anomalies detected.',
        'Navigation systems online.',
        'Monitoring mission activity...',
        'Telemetry uplink stable.',
        'Archive cache synchronized.',
        'Peripheral systems responsive.',
        'Maintaining orbital connection...',
        'Mission records secured.',
        'Analyzing mission data...',

        'Ew. A bug. Ew.',
        'Coffee levels above acceptable threshold. Acceptable threshold: zero.',
        'Recalculating trajectory for dramatic effect.',
        'Nothing exploded. Excellent.',
        'Detecting suspicious levels of competence.',
        'Archive gremlins contained.',
        'Rebooting unnecessary subsystem...',
        'Running anti-boring protocol...',
        'Anti-boring protocol successful.',
        'Checking mission snacks...',
        'Mission snacks critically low.',
        'Searching for hostile CSS...',
        'CSS remains temperamental.',
        'Evaluating interface aesthetics...',
        'Interface remains suspiciously attractive.',
        'Re-establishing connection with reality...',
        'Reality connection unstable.',
        'Looking busy...',
        'Still looking busy.',
        'Initiating mysterious blinking sequence...',
        'Blinking sequence complete.',
        'Fantasizing about employment...',
        'Running existential crisis simulator...',
    ];

    const ambientSequences = [
        [
            'Searching for signs of intelligent life...',
            'Intelligent life not confirmed.'
        ],
        [
            'Consulting the stars...',
            'The stars declined to comment.'
        ],
        [
            'Running highly scientific vibes check...',
            'Vibes nominal.'
        ],
        [
            'Searching for missing semicolon...',
            'Semicolon deemed nonessential.'
        ],
        [
            'Requesting emotional support from server...',
            'Server left message on read.'
        ],
        [
            'Performing routine existential diagnostic...',
            'Existential diagnostic inconclusive.'
        ],
        [
            'Checking if designer is still awake...',
            'Designer status: concerning.'
        ],
        [
            'Calculating probability of success...',
            'Probability classified.'
        ],
        [
            'Running self-diagnostic...',
            'Self-diagnostic complete. All systems: super slay.',
        ]
    ];

   function addLogEntry(message) {
        logQueue = logQueue.then(() =>
            createAndTypeLogEntry(message)
        );

        return logQueue;
    }


    async function createAndTypeLogEntry(message) {
        const entry =
            document.createElement('p');

        entry.className =
            'mission-log-entry';

        logBody.appendChild(entry);

        while (
            logBody.children.length >
            MAX_LOG_ENTRIES
        ) {
            logBody.removeChild(
                logBody.firstElementChild
            );
        }

        /*
        * Give the browser a frame to actually
        * add the new line before we scroll.
        */
        await new Promise(resolve =>
            requestAnimationFrame(resolve)
        );

        scrollLogToBottom(false);

        await typeText(
            entry,
            `> ${message}`,
            18
        );

        scrollLogToBottom(true);
    }


    function scrollLogToBottom(smooth = false) {
        logBody.scrollTo({
            top: logBody.scrollHeight,
            behavior: smooth
                ? 'smooth'
                : 'auto'
        });
    }

    function clearProjectTimeouts() {
        projectTimeouts.forEach(timeout => {
            clearTimeout(timeout);
        });

        projectTimeouts = [];
    }

    function logProject(card) {
        const name = card.dataset.projectName;
        const type = card.dataset.projectType;
        const year = card.dataset.projectYear;
        const note = card.dataset.projectNote;

        if (currentProject === name) {
            return;
        }

        currentProject = name;

        clearProjectTimeouts();

        addLogEntry(`Target acquired: ${name}`);

        const classificationTimeout = setTimeout(() => {
            addLogEntry(
                `Classification: ${type} / ${year}`
            );
        }, 1200);

        const noteTimeout = setTimeout(() => {
            addLogEntry(note);
        }, 2400);

        projectTimeouts.push(
            classificationTimeout,
            noteTimeout
        );
    }

    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            logProject(card);
        });
    });

    function scheduleAmbientMessage() {
        const delay = 20000 + Math.random() * 7000;

        setTimeout(() => {
            const useSequence = Math.random() < 0.25;

            if (useSequence) {
                const sequence =
                    ambientSequences[
                        Math.floor(
                            Math.random() * ambientSequences.length
                        )
                    ];

                addLogEntry(sequence[0]);

                setTimeout(() => {
                    addLogEntry(sequence[1]);
                }, 1800);

            } else {
                const randomIndex =
                    Math.floor(
                        Math.random() * ambientMessages.length
                    );

                addLogEntry(
                    ambientMessages[randomIndex]
                );
            }

            scheduleAmbientMessage();
        }, delay);
    }

    scheduleAmbientMessage();

    function typeText(
        element,
        text,
        speed = 22
    ) {
        return new Promise(resolve => {
            element.textContent = "";
            element.classList.add("typing");

            let index = 0;

            function typeCharacter() {
                element.textContent +=
                    text[index];

                index++;

                /*
                * Keep the currently typing
                * line visible.
                */
                scrollLogToBottom(false);

                if (index < text.length) {
                    setTimeout(
                        typeCharacter,
                        speed
                    );
                } else {
                    element.classList.remove(
                        "typing"
                    );

                    resolve();
                }
            }

            typeCharacter();
        });
    }
}