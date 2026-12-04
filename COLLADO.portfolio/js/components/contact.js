import { select, showToast } from "../utils/dom.js";

export function initContactForm() {
    const form = select("#contact-form");
    form?.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = select("#contact-name").value.trim();
        showToast(`Thank you ${name}! Your message has been sent.`);
        form.reset();
    });
}
