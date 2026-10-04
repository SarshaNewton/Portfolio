const cursor = document.querySelector('.custom-cursor');

if (cursor) {
    function getLuminance(rgb) {
        const values = rgb.match(/\d+/g);

        if (!values || values.length < 3) return null;

        const [r, g, b] = values.map(Number);

        return (0.299 * r + 0.587 * g + 0.114 * b);
    }

    function findVisibleBackground(element) {
        let current = element;

        while (current && current !== document.documentElement) {
            const styles = getComputedStyle(current);
            const backgroundColor = styles.backgroundColor;

            if (
                backgroundColor &&
                backgroundColor !== 'transparent' &&
                backgroundColor !== 'rgba(0, 0, 0, 0)'
            ) {
                return backgroundColor;
            }

            current = current.parentElement;
        }

        return null;
    }

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;

        const hoveredElement = document.elementFromPoint(
            e.clientX,
            e.clientY
        );

        if (!hoveredElement) return;


        /* ==============================================================
           Selectable / Clickable State
           ============================================================== */

        const selectable = hoveredElement.closest(
            'a, button, [data-select], .project-card, .zoomable, .click-collector'
        );

        cursor.classList.toggle('select', Boolean(selectable));


        /* ==============================================================
           Cursor Colour
           ============================================================== */

        const forceDark = hoveredElement.closest(
            '[data-cursor="dark"]'
        );

        const forceLight = hoveredElement.closest(
            '[data-cursor="light"]'
        );

        if (forceDark) {
            cursor.classList.add('dark');
        }

        else if (forceLight) {
            cursor.classList.remove('dark');
        }

        else {
            const background = findVisibleBackground(hoveredElement);

            if (background) {
                const luminance = getLuminance(background);

                if (luminance !== null) {
                    cursor.classList.toggle(
                        'dark',
                        luminance > 160
                    );
                }
            }
        }
    });


    /* ==============================================================
       Click State
       ============================================================== */

    document.addEventListener('mousedown', () => {
        cursor.classList.add('clicking');
    });

    document.addEventListener('mouseup', () => {
        cursor.classList.remove('clicking');
    });


    /* ==============================================================
       Hide Cursor Outside Browser Window
       ============================================================== */

    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
    });
}