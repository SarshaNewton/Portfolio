export function initHomeScroll() {
    let activeProject = 0;
    /* ==============================================================
       Elements
       ============================================================== */

    const heroZone =
        document.querySelector('#hero-scroll-zone');

    const heroText =
        document.querySelector('#hero-text');

    const heroPhoto =
        document.querySelector('#hero-photo');

    const featuredZone =
        document.querySelector('#featured-scroll-zone');

    const featuredTrack =
        document.querySelector('#featured-projects');
    
    const featuredSticky =
        document.querySelector('#featured-sticky');

    if (
        !heroZone ||
        !heroText ||
        !heroPhoto ||
        !featuredZone ||
        !featuredTrack ||
        !featuredSticky
    ) {
        return;
    }


    /* ==============================================================
       Helpers
       ============================================================== */

    const clamp = (
        value,
        minimum = 0,
        maximum = 1
    ) => {
        return Math.min(
            Math.max(value, minimum),
            maximum
        );
    };


    const mapProgress = (
        progress,
        start,
        end
    ) => {
        return clamp(
            (progress - start) /
            (end - start)
        );
    };


    /* ==============================================================
       Hero
       ============================================================== */

    function updateHero() {

        const rect =
            heroZone.getBoundingClientRect();

        const scrollDistance =
            heroZone.offsetHeight -
            window.innerHeight;


        if (scrollDistance <= 0) {
            return;
        }


        const progress = clamp(
            -rect.top / scrollDistance
        );


        /*
         * Earth begins moving first.
         */

        const earthProgress =
            mapProgress(progress, 0.08, 0.96);


        /*
         * Hero copy waits slightly longer before fading.
         */

        const textProgress =
            mapProgress(progress, 0.25, 0.78);


        /*
         * Earth drops downward,
         * creating the illusion that we're
         * leaving Earth behind.
         */

        heroPhoto.style.transform =
            `translate3d(
                0,
                ${earthProgress * 75}vh,
                0
            )`;


        /*
         * Hero text fades and drifts upward.
         */

        heroText.style.opacity =
            `${1 - textProgress}`;

        heroText.style.transform =
            `translate3d(
                0,
                ${textProgress * -35}px,
                0
            )`;
        const handoffProgress =
            mapProgress(
                progress,
                0.82,
                1
            );

        featuredSticky.style.opacity =
            `${handoffProgress}`;

        heroPhoto.style.opacity =
            `${1 - handoffProgress}`;
    }


    /* ==============================================================
       Horizontal Featured Projects
       ============================================================== */

    function updateProjects() {

        const rect =
            featuredZone.getBoundingClientRect();

        const scrollDistance =
            featuredZone.offsetHeight -
            window.innerHeight;

        if (scrollDistance <= 0) {
            return;
        }

        const progress = clamp(
            -rect.top / scrollDistance
        );

        const panels =
            featuredTrack.querySelectorAll('.project-page');

        const panelCount = panels.length;

        // const rawIndex =
        //     progress * (panelCount - 1);

        // const newIndex =
        //     Math.floor(rawIndex + 0.65);

        let newIndex = 0;

        if (progress < 0.34) {
            newIndex = 0; // FADE
        } else if (progress < 0.56) {
            newIndex = 1; // OZ
        } else if (progress < 0.78) {
            newIndex = 2; // THRILLER
        } else {
            newIndex = 3; // ARCHIVE
        }

        if (newIndex !== activeProject) {

            activeProject = newIndex;

            const targetPanel =
                panels[activeProject];

            const x =
                targetPanel.offsetLeft;

            featuredTrack.style.transform =
                `translate3d(${-x}px, 0, 0)`;
        }
    }


    /* ==============================================================
       Main Update
       ============================================================== */

    function update() {
        updateHero();
        updateProjects();
    }


    /* ==============================================================
       requestAnimationFrame
       ============================================================== */

    let ticking = false;


    function requestUpdate() {

        if (ticking) {
            return;
        }


        ticking = true;


        requestAnimationFrame(() => {

            update();

            ticking = false;

        });
    }


    /* ==============================================================
       Events
       ============================================================== */

    window.addEventListener(
        'scroll',
        requestUpdate,
        { passive: true }
    );

    window.addEventListener(
        'resize',
        requestUpdate
    );


    /* Initial calculation */

    update();
}