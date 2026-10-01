export function initMissionLog() {
    const log = document.querySelector('#mission-log');
    const cards = document.querySelectorAll('.project-card');

    if (!log || !cards.length) return;

    const line1 = document.querySelector('#mission-log-line-1');
    const line2 = document.querySelector('#mission-log-line-2');
    const line3 = document.querySelector('#mission-log-line-3');

    cards.forEach((card) => {
        card.addEventListener('mouseenter', () => {
            const name = card.dataset.projectName;
            const type = card.dataset.projectType;
            const year = card.dataset.projectYear;
            const note = card.dataset.projectNote;

            line1.textContent = `> Target acquired: ${name}`;
            line2.textContent = `> Classification: ${type} / ${year}`;
            line3.textContent = `> ${note}`;
        });

        card.addEventListener('mouseleave', () => {
            line1.textContent = '> Archive initialized.';
            line2.textContent = '> 04 missions indexed.';
            line3.textContent = '> Awaiting operator input...';
        });
    });
}