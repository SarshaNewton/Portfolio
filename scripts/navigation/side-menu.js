export function initSideNav() {

    const menuButton =
        document.getElementById('menu-button');

    const menu =
        document.getElementById('menu');

    const nav =
        document.getElementById('side-nav');

    const slider =
        document.getElementById('slide-container');

    const navPanel =
        document.getElementById('side-nav-panel');

    const clickCollectors =
        document.getElementsByClassName('click-collector');

    const closeMenu =
        document.getElementById('close-menu');


    if (
        !menuButton ||
        !menu ||
        !nav ||
        !slider ||
        !navPanel
    ) {
        return;
    }


    let isOpen = false;
    let isPeeping = false;


    /* =========================================================
       Helpers
    ========================================================= */

    function applyTransform() {

        if (!isOpen && !isPeeping) {
            return;
        }


        if (window.innerWidth <= 1000) {

            const panelHeight =
                navPanel.getBoundingClientRect().height;

            nav.style.zIndex = '1000';


            if (isPeeping) {

                nav.style.transform =
                    `translateY(-40px)`;

                slider.style.transform =
                    `translateY(-40px)`;

            } else {

                nav.style.transform = '';

                navPanel.style.transform =
                    `translateY(${-panelHeight}px)`;

                slider.style.transform =
                    `translateY(${-panelHeight}px)`;

                if (closeMenu) {
                    closeMenu.hidden = false;
                }
            }

        } else {

            const panelWidth =
                navPanel.getBoundingClientRect().width;

            navPanel.style.transform = '';


            if (isPeeping) {

                slider.style.transform =
                    `translateX(-40px)`;

            } else {

                slider.style.transform =
                    `translateX(${-panelWidth}px)`;

                if (closeMenu) {
                    closeMenu.hidden = false;
                }
            }
        }
    }


    /* =========================================================
       Open
    ========================================================= */

    function openNav() {

        isPeeping = false;
        isOpen = true;

        menuButton.classList.add('pop-out');

        menu.style.pointerEvents = 'none';

        nav.hidden = false;


        Array.from(clickCollectors).forEach(el => {
            el.hidden = false;
        });


        requestAnimationFrame(() => {
            applyTransform();
        });
    }


    /* =========================================================
       Close
    ========================================================= */

    function closeNav() {

        navPanel.style.transform = '';
        slider.style.transform = '';


        slider.addEventListener(
            'transitionend',
            () => {

                nav.classList.remove('transform');

                menu.style.pointerEvents = 'all';

                if (closeMenu) {
                    closeMenu.hidden = true;
                }


                nav.style.zIndex = '0';

                menuButton.classList.remove('pop-out');
                menuButton.classList.add('pop-in');


                setTimeout(() => {
                    menuButton.classList.remove('pop-in');
                }, 300);


                nav.hidden = true;


                Array.from(clickCollectors).forEach(el => {
                    el.hidden = true;
                });

            },
            {
                once: true
            }
        );


        isPeeping = false;
        isOpen = false;
    }


    /* =========================================================
       Peep
    ========================================================= */

    function peepNav() {

        if (isOpen) {
            return;
        }


        if (window.innerWidth <= 1000) {
            menu.style.zIndex = '9999';
        }


        isPeeping = true;

        nav.hidden = false;


        requestAnimationFrame(() => {
            applyTransform();
        });
    }


    /* =========================================================
       Events
    ========================================================= */

    menuButton.addEventListener(
        'click',
        () => {

            isOpen
                ? closeNav()
                : openNav();
        }
    );


    Array.from(clickCollectors).forEach(
        clickCollector => {

            clickCollector.addEventListener(
                'click',
                closeNav
            );
        }
    );


    if (closeMenu) {

        closeMenu.addEventListener(
            'click',
            closeNav
        );
    }


    window.addEventListener(
        'resize',
        applyTransform
    );


    menuButton.addEventListener(
        'mouseenter',
        () => {
            peepNav();
        }
    );


    menuButton.addEventListener(
        'mouseleave',
        () => {

            if (isPeeping && !isOpen) {

                if (window.innerWidth <= 1000) {
                    nav.style.transform = '';
                }


                slider.style.transform = '';


                slider.addEventListener(
                    'transitionend',
                    () => {

                        nav.hidden = true;

                        menu.style.zIndex = '999';

                        nav.style.zIndex = '0';
                    },
                    {
                        once: true
                    }
                );


                isPeeping = false;
            }
        }
    );
}