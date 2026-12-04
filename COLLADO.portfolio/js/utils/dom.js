export const select = (selector, root = document) => root.querySelector(selector);

export const selectAll = (selector, root = document) => [...root.querySelectorAll(selector)];

export function showToast(message) {
    const toast = select("#toast");
    const toastText = select("#toast-text");

    if (!toast || !toastText) {
        console.error("Toast UI is missing from the page.");
        return;
    }

    toastText.textContent = message;
    toast.classList.remove("translate-y-20", "opacity-0");
    window.clearTimeout(showToast.timeoutId);
    showToast.timeoutId = window.setTimeout(() => {
        toast.classList.add("translate-y-20", "opacity-0");
    }, 3000);
}
