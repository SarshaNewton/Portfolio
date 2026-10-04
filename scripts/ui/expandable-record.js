export function initExpandableRecord() {
    const records = document.querySelectorAll(".expandable-record");

    if (!records.length) return;

    records.forEach(record => {
        const button = record.querySelector(".record-expand-button");

        if (!button) return;
        record.addEventListener("click", event => {

            const interactiveElement = event.target.closest(
                "a, button:not(.record-expand-button)"
            );

            if (interactiveElement) return;

            record.classList.toggle("expanded");
            const expanded = record.classList.contains("expanded");

            button.setAttribute(
                "aria-label",
                expanded ? "Collapse record" : "Expand record"
            );

            button.setAttribute(
                "aria-expanded",
                expanded
            );
        });
    });
}