export function initHomeScroll() {

    let activeProject = -1;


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

    const archiveLanding =
        document.querySelector('#archive-landing');


    if (
        !heroZone ||
        !heroText ||
        !heroPhoto ||
        !featuredZone ||
        !featuredTrack ||
        !featuredSticky ||
        !archiveLanding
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


        const progress =
            clamp(
                -rect.top / scrollDistance
            );


        /* ----------------------------------------------------------
           EARTH
           Continuous movement with smooth acceleration/deceleration
           ---------------------------------------------------------- */

        const rawEarthProgress =
            progress;

        const earthProgress =
            rawEarthProgress *
            rawEarthProgress *
            (3 - 2 * rawEarthProgress);


        /* ----------------------------------------------------------
           TEXT
           Still gets its own timing window
           ---------------------------------------------------------- */

        const textProgress =
            mapProgress(
                progress,
                0.25,
                0.78
            );


        /* ----------------------------------------------------------
           HANDOFF
           Fade into featured projects near the end
           ---------------------------------------------------------- */

        const handoffProgress =
            mapProgress(
                progress,
                0.82,
                1
            );


        heroPhoto.style.transform =
            `translate3d(
                0,
                ${earthProgress * 75}vh,
                0
            )`;


        heroText.style.opacity =
            `${1 - textProgress}`;


        heroText.style.transform =
            `translate3d(
                0,
                ${textProgress * -35}px,
                0
            )`;


        heroPhoto.style.opacity =
            `${1 - handoffProgress}`;


        featuredSticky.style.opacity =
            `${handoffProgress}`;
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


        const progress =
            clamp(
                -rect.top / scrollDistance
            );


        const panels =
            featuredTrack.querySelectorAll(
                '.project-page'
            );


        if (!panels.length) {
            return;
        }


        let newIndex = 0;


        if (progress < 0.34) {

            newIndex = 0;

        } else if (progress < 0.56) {

            newIndex = 1;

        } else if (progress < 0.78) {

            newIndex = 2;

        } else {

            newIndex = 3;
        }


        if (newIndex === activeProject) {
            return;
        }


        activeProject =
            newIndex;


        const targetPanel =
            panels[activeProject];


        if (!targetPanel) {
            return;
        }


        const x =
            targetPanel.offsetLeft;


        featuredTrack.style.transform =
            `translate3d(
                ${-x}px,
                0,
                0
            )`;
    }


    /* ==============================================================
       Archive Landing
       ============================================================== */

    function unHideArchiveLanding() {

        if (activeProject === 3) {

            archiveLanding.classList.add(
                'is-visible'
            );

        } else {

            archiveLanding.classList.remove(
                'is-visible'
            );
        }
    }


    /* ==============================================================
       Main Update
       ============================================================== */

    function update() {

        updateHero();
        updateProjects();
        unHideArchiveLanding();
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


        requestAnimationFrame(
            () => {

                update();

                ticking = false;
            }
        );
    }


    /* ==============================================================
       Events
       ============================================================== */

    window.addEventListener(
        'scroll',
        requestUpdate,
        {
            passive: true
        }
    );


    window.addEventListener(
        'resize',
        () => {

            activeProject = -1;

            requestUpdate();
        }
    );


    /* ==============================================================
       Initial Render
       ============================================================== */

    update();
    const params =
        new URLSearchParams(window.location.search);

        if (params.get('section') === 'all-projects') {

            const scrollDistance =
                featuredZone.offsetHeight -
                window.innerHeight;

            const targetProgress = 0.79;

            const featuredTop =
                featuredZone.getBoundingClientRect().top +
                window.scrollY;

            const targetY =
                featuredTop +
                (scrollDistance * targetProgress);

            window.scrollTo({
                top: targetY,
                behavior: 'auto'
            });

            requestAnimationFrame(() => {
                update();
            });
        }
}