export function initImageInspector() {

    const pictures =
        document.querySelectorAll('.zoomable');

    const inspectionView =
        document.getElementById('inspection-view');

    const inspector =
        document.querySelector('.image-inspector');


    if (
        !pictures.length ||
        !inspectionView ||
        !inspector
    ) {
        return;
    }


    pictures.forEach(picture => {

        picture.addEventListener(
            'mouseenter',
            () => {

                inspector.classList.add('active');

                inspectionView.style.backgroundImage =
                    `url("${picture.currentSrc || picture.src}")`;


                const placeholder =
                    inspectionView.querySelector(
                        '.inspection-placeholder'
                    );


                if (placeholder) {
                    placeholder.style.display = 'none';
                }
            }
        );


        picture.addEventListener(
            'mousemove',
            event => {

                const rect =
                    picture.getBoundingClientRect();


                const x =
                    (
                        (event.clientX - rect.left) /
                        rect.width
                    ) * 100;


                const y =
                    (
                        (event.clientY - rect.top) /
                        rect.height
                    ) * 100;


                inspectionView.style.backgroundPosition =
                    `${x}% ${y}%`;
            }
        );


        picture.addEventListener(
            'mouseleave',
            () => {

                inspector.classList.remove('active');

            }
        );

    });
}