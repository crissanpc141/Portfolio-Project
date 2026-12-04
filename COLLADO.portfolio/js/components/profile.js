import { PROFILE_EMAIL } from "../config/data.js";
import { select, showToast } from "../utils/dom.js";

export function initProfileControls() {
    const copyButton = select('[data-action="copy-email"]');
    const photoInput = select("#photo-upload");
    const image = select("#profile-img");

    const showPhotoFallback = () => {
        image.style.display = "none";
        image.parentElement?.classList.add("profile-image-fallback");
    };

    image?.addEventListener("error", showPhotoFallback);
    image?.addEventListener("load", () => {
        image.style.display = "";
        image.parentElement?.classList.remove("profile-image-fallback");
    });
    if (image?.complete && !image.naturalWidth) showPhotoFallback();

    copyButton?.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(PROFILE_EMAIL);
            showToast("Email copied to clipboard!");
        } catch (error) {
            console.error("Unable to copy the email address.", error);
            showToast(`Copy unavailable. Email: ${PROFILE_EMAIL}`);
        }
    });

    photoInput?.addEventListener("change", (event) => {
        const [file] = event.currentTarget.files;
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            showToast("Please choose an image file.");
            return;
        }

        const reader = new FileReader();
        reader.addEventListener("load", () => {
            if (typeof reader.result !== "string") {
                showToast("The selected photo could not be loaded.");
                return;
            }

            if (image) {
                image.src = reader.result;
                showToast("Profile photo updated successfully!");
            }
        });
        reader.addEventListener("error", () => {
            showToast("The selected photo could not be loaded.");
        });
        reader.readAsDataURL(file);
    });
}
