import { PROJECT_DETAILS } from "../config/data.js";
import { select, selectAll } from "../utils/dom.js";

const activeClasses = ["bg-emerald-500", "text-obsidian", "font-semibold"];
const inactiveClasses = ["bg-cardbg", "text-gray-400", "border", "border-cardborder"];

function filterProjects(category, activeButton) {
    selectAll(".filter-btn").forEach((button) => {
        button.classList.remove(...activeClasses);
        button.classList.add(...inactiveClasses);
        button.setAttribute("aria-pressed", "false");
    });
    activeButton.classList.remove(...inactiveClasses);
    activeButton.classList.add(...activeClasses);
    activeButton.setAttribute("aria-pressed", "true");

    selectAll(".project-card").forEach((card) => {
        card.hidden = category !== "all" && !card.classList.contains(category);
    });
}

function openProject(projectId) {
    const details = PROJECT_DETAILS[projectId];
    const modal = select("#project-modal");
    if (!details || !modal) return;

    select("#modal-title").textContent = details.title;
    select("#modal-desc").textContent = details.description;
    select("#modal-tech").textContent = details.technologies;
    select("#modal-highlights").textContent = details.highlights;
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    modal.setAttribute("aria-hidden", "false");
    select('[data-action="close-modal"]', modal)?.focus();
}

function closeProject() {
    const modal = select("#project-modal");
    if (!modal) return;

    modal.classList.add("hidden");
    modal.classList.remove("flex");
    modal.setAttribute("aria-hidden", "true");
}

export function initProjectInteractions() {
    document.addEventListener("click", (event) => {
        const target = event.target;
        if (!(target instanceof Element)) return;

        const filterButton = target.closest("[data-project-filter]");
        if (filterButton) {
            filterProjects(filterButton.dataset.projectFilter, filterButton);
            return;
        }

        const closeButton = target.closest('[data-action="close-modal"]');
        if (closeButton) {
            closeProject();
            return;
        }

        const card = target.closest("[data-project]");
        if (card) {
            openProject(card.dataset.project);
            return;
        }

        if (target === select("#project-modal")) closeProject();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeProject();
    });
}
