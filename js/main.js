document.addEventListener("DOMContentLoaded", () => {
    // 1. Menú hamburguesa en celulares
    const menuToggle = document.querySelector(".menu-toggle");
    const mainNav = document.querySelector(".main-nav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", () => {
            const isOpen = mainNav.classList.toggle("is-open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        mainNav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                mainNav.classList.remove("is-open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // 2. Mensajes personalizados en enlaces de WhatsApp
    document.querySelectorAll(".whatsapp-link").forEach((link) => {
        const customMessage = link.getAttribute("data-message");
        const baseHref = link.getAttribute("href");

        if (!customMessage || !baseHref) return;

        try {
            const url = new URL(baseHref);
            url.searchParams.set("text", customMessage);
            link.setAttribute("href", url.toString());
        } catch {
            const separator = baseHref.includes("?") ? "&" : "?";
            link.setAttribute("href", `${baseHref}${separator}text=${encodeURIComponent(customMessage)}`);
        }
    });
});