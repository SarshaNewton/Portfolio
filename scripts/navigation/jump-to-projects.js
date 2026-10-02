export function initJumpToProjects() {
    const menuDiv = document.getElementById('menu');
    const jumpButton = document.getElementById('jump-button');
    const featuredZone = document.getElementById('featured-scroll-zone');

    if (!jumpButton || !featuredZone || !menuDiv) {
        return;
    }

    jumpButton.addEventListener('click', () => {
        const zoneTop = featuredZone.getBoundingClientRect().top + window.scrollY;
        const scrollDistance = featuredZone.offsetHeight - window.innerHeight;

        const archiveProgress = 0.8;
        const targetScroll = zoneTop + (scrollDistance * archiveProgress);

        window.scrollTo({
            top: targetScroll,
            behavior: 'smooth'
        });

        menuDiv.classList.add('pop-out');
    });
}

export function initHideJumpToProjects() {

    const sentinel = document.getElementById('jump-button-sentinel');
    const jumpButton = document.getElementById('jump-button');
    const menuDiv = document.getElementById('menu');

    if (!sentinel || !jumpButton ||!menuDiv) {
        return;
    }

    function toggleJump() {

        const rect = sentinel.getBoundingClientRect();
        const hasPassed = rect.top <= 0;


        if (hasPassed) {
            jumpButton.classList.add('jump-visible' );
            menuDiv.classList.add('pop-out');

        } else {
            jumpButton.classList.remove('jump-visible');
            menuDiv.classList.remove('pop-out');
        }
    }

    toggleJump();

    /* Scroll / resize */

    window.addEventListener('scroll', toggleJump,{
        passive: true
    });
    window.addEventListener('resize',toggleJump);
    window.addEventListener('hashchange',() => {
        requestAnimationFrame(
            toggleJump
        );
    });
    window.addEventListener('popstate',() => {
        requestAnimationFrame(
            toggleJump
        );
    });
    window.addEventListener('load', toggleJump);
}