const SHOW_EVENT = "section:show";

// Tell a section it is now on screen
export function showSection(section: HTMLElement) {
    section.dataset.shown = "true";
    section.dispatchEvent(new CustomEvent(SHOW_EVENT));
}

// Run the callback the first time the section is shown.
// If it was already shown before this was set up, run it right away.
export function onFirstShow(section: HTMLElement, callback: () => void) {
    if (section.dataset.shown === "true") {
        callback();
        return;
    }
    section.addEventListener(SHOW_EVENT, callback, { once: true });
}
