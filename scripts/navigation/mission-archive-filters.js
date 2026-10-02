export function initMissionArchiveFilters() {
    const filterToggle = document.getElementById('mission-filter-toggle');

    const filterContainer = document.getElementById(
        'mission-archive-filters'
    );

    const filterButtons = document.querySelectorAll(
        '.mission-archive-filter-button'
    );

    const projectCards = document.querySelectorAll(
        '.project-card'
    );

    if (
        !filterToggle ||
        !filterContainer ||
        !filterButtons.length ||
        !projectCards.length
    ) {
        return;
    }

    filterToggle.addEventListener('click', () => {
        const isCollapsed =
            filterContainer.classList.toggle('is-collapsed');

        filterToggle.setAttribute(
            'aria-expanded',
            String(!isCollapsed)
        );
    });

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;

            filterButtons.forEach(otherButton => {
                otherButton.classList.remove('active');
            });

            button.classList.add('active');

            projectCards.forEach(card => {
                const tags = card.dataset.tags
                    ? card.dataset.tags.toLowerCase().split(' ')
                    : [];

                const shouldShow =
                    filter === 'all' ||
                    tags.includes(filter);

                card.classList.toggle(
                    'filtered-out',
                    !shouldShow
                );
            });
        });
    });
}