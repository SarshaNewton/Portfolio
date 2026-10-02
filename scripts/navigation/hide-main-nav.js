export function initHideNav() {
    const nav = document.getElementById('nav');
    const featuredZone = document.getElementById('featured-scroll-zone');

    if (!nav || !featuredZone) {
        return;
    }

    function toggleNav() {
        const rect = featuredZone.getBoundingClientRect();
        const hasPassed = rect.top <= 0;

        if (hasPassed) {
            nav.classList.remove('hidden');
        } else {
            nav.classList.add('hidden');
        }
    }

    window.addEventListener('scroll', toggleNav);
}