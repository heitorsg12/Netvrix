document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("theme-toggle");
    const storageKey = "preferred-theme";
    const profileCards = document.querySelectorAll(".profile");
    const icons = {
        light: `
            <svg class="theme-icon" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="4"></circle>
                <path d="M12 2.5v2.2"></path>
                <path d="M12 19.3v2.2"></path>
                <path d="M2.5 12h2.2"></path>
                <path d="M19.3 12h2.2"></path>
                <path d="M5.3 5.3l1.6 1.6"></path>
                <path d="M17.1 17.1l1.6 1.6"></path>
                <path d="M18.7 5.3l-1.6 1.6"></path>
                <path d="M6.9 17.1l-1.6 1.6"></path>
            </svg>
        `,
        dark: `
            <svg class="theme-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 14.5A7.5 7.5 0 0 1 9.5 5 8.5 8.5 0 1 0 19 14.5z"></path>
            </svg>
        `
    };

    if (!toggle) {
        return;
    }

    const applyTheme = (theme) => {
        const isLightMode = theme === "light";
        document.body.classList.toggle("light-mode", isLightMode);
        toggle.innerHTML = isLightMode ? icons.light : icons.dark;
        toggle.setAttribute("aria-pressed", String(isLightMode));
        toggle.setAttribute("aria-label", isLightMode ? "Ativar modo escuro" : "Ativar modo claro");
    };

    const savedTheme = localStorage.getItem(storageKey);
    applyTheme(savedTheme === "light" ? "light" : "dark");

    toggle.addEventListener("click", () => {
        const nextTheme = document.body.classList.contains("light-mode") ? "dark" : "light";
        applyTheme(nextTheme);
        localStorage.setItem(storageKey, nextTheme);
    });

    profileCards.forEach((card) => {
        const activateProfile = () => {
            const profileName = card.querySelector("h2")?.textContent?.trim() || card.dataset.profileName;
            const profileImage = card.querySelector("img")?.getAttribute("src") || card.dataset.profileImage;

            if (profileName && profileImage) {
                localStorage.setItem("perfilAtivoNome", profileName);
                localStorage.setItem("perfilAtivoImagem", profileImage);
            }

            window.location.href = "./catalogo/catalogo.html";
        };

        card.addEventListener("click", activateProfile);
        card.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                activateProfile();
            }
        });
    });
});
