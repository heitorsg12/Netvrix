import { categories } from "./data.js";
import { createCarousel } from "./components/Carousel.js";

document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("theme-toggle");
    const storageKey = "preferred-theme";
    const nomePerfil = localStorage.getItem("perfilAtivoNome");
    const imagemPerfil = localStorage.getItem("perfilAtivoImagem");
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

    const applyTheme = (theme) => {
        const isLightMode = theme === "light";
        document.body.classList.toggle("light-mode", isLightMode);

        if (toggle) {
            toggle.innerHTML = isLightMode ? icons.light : icons.dark;
            toggle.setAttribute("aria-pressed", String(isLightMode));
            toggle.setAttribute("aria-label", isLightMode ? "Ativar modo escuro" : "Ativar modo claro");
        }
    };

    if (nomePerfil && imagemPerfil) {
        const kidsLink = document.querySelector(".kids-link");
        const profileIcon = document.querySelector(".profile-icon");

        if (kidsLink) {
            kidsLink.textContent = nomePerfil;
        }

        if (profileIcon) {
            profileIcon.src = `../${imagemPerfil}`;
        }
    }

    const savedTheme = localStorage.getItem(storageKey);
    applyTheme(savedTheme === "light" ? "light" : "dark");

    if (toggle) {
        toggle.addEventListener("click", () => {
            const nextTheme = document.body.classList.contains("light-mode") ? "dark" : "light";
            applyTheme(nextTheme);
            localStorage.setItem(storageKey, nextTheme);
        });
    }

    const container = document.getElementById("main-content");

    if (container) {
        categories.forEach((category) => {
            const carousel = createCarousel(category);
            container.appendChild(carousel);
        });
    }
});
