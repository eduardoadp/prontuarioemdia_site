(() => {
  "use strict";

  const config = window.PED_CONFIG || {};

  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  document.querySelectorAll("[data-play-store]").forEach((element) => {
    element.setAttribute("href", config.playStoreUrl || "#");
    element.setAttribute("target", "_blank");
    element.setAttribute("rel", "noopener noreferrer");
  });

  document.querySelectorAll("[data-instagram]").forEach((element) => {
    element.setAttribute("href", config.instagramUrl || "#");
  });

  document.querySelectorAll("[data-youtube]").forEach((element) => {
    element.setAttribute("href", config.youtubeUrl || "#");
  });

  const menuButton = document.querySelector("[data-menu-button]");
  const menu = document.querySelector("[data-menu]");

  if (menuButton && menu) {
    menuButton.addEventListener("click", () => {
      const expanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!expanded));
      menu.classList.toggle("is-open", !expanded);
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuButton.setAttribute("aria-expanded", "false");
        menu.classList.remove("is-open");
      });
    });
  }

  const getShareUrl = () => {
    const localHosts = new Set(["localhost", "127.0.0.1", "::1"]);
    const isLocalEnvironment = localHosts.has(window.location.hostname);
    const base = isLocalEnvironment
      ? window.location.origin
      : (config.siteUrl || window.location.origin);

    return new URL(
      config.waitlistPath || "/lista-de-espera/",
      `${base.replace(/\/$/, "")}/`
    ).toString();
  };

  document.querySelectorAll("[data-share]").forEach((button) => {
    button.addEventListener("click", async () => {
      const shareData = {
        title: config.shareTitle || document.title,
        text: config.shareText || "",
        url: getShareUrl()
      };

      try {
        if (navigator.share) {
          await navigator.share(shareData);
          return;
        }

        await navigator.clipboard.writeText(shareData.url);
        const original = button.textContent;
        button.textContent = "Link copiado";
        setTimeout(() => {
          button.textContent = original;
        }, 2200);
      } catch (error) {
        if (error && error.name !== "AbortError") {
          window.prompt("Copie o link:", shareData.url);
        }
      }
    });
  });

  document.querySelectorAll("[data-copy-link]").forEach((button) => {
    button.addEventListener("click", async () => {
      const url = getShareUrl();
      try {
        await navigator.clipboard.writeText(url);
        const original = button.textContent;
        button.textContent = "Link copiado";
        setTimeout(() => {
          button.textContent = original;
        }, 2200);
      } catch {
        window.prompt("Copie o link:", url);
      }
    });
  });
})();
