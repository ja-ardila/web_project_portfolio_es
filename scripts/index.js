document.querySelector("#current-year").textContent = new Date().getFullYear();

const themeToggle = document.querySelector(".theme-toggle");
const themeToggleIcon = document.querySelector(".theme-toggle__icon");
const themeToggleLabel = document.querySelector(".theme-toggle__label");
const colorSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)");

const updateThemeToggle = () => {
  const isDark = document.documentElement.dataset.theme === "dark";
  const nextTheme = isDark ? "light" : "dark";
  const labels = {
    es: {
      light: ["Tema claro", "Cambiar a tema claro"],
      dark: ["Tema oscuro", "Cambiar a tema oscuro"],
    },
    en: {
      light: ["Light theme", "Switch to light theme"],
      dark: ["Dark theme", "Switch to dark theme"],
    },
  };
  const [label, action] = labels[document.documentElement.lang][nextTheme];

  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", action);
  themeToggleIcon.textContent = isDark ? "☀" : "☾";
  themeToggleLabel.textContent = label;
};

const setTheme = (theme, persist = true) => {
  document.documentElement.dataset.theme = theme;

  if (persist) {
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // El tema sigue funcionando durante la sesión si el almacenamiento falla.
    }
  }

  updateThemeToggle();
};

themeToggle.addEventListener("click", () => {
  const nextTheme =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
});

colorSchemeQuery.addEventListener("change", (event) => {
  try {
    if (localStorage.getItem("portfolio-theme")) {
      return;
    }
  } catch {
    // Si no hay almacenamiento, el tema puede seguir al sistema.
  }

  setTheme(event.matches ? "dark" : "light", false);
});

const languageLinks = document.querySelectorAll(".language__link");
const languageKey = "portfolio-language";

// El HTML es la fuente en español, incluso si JavaScript está desactivado.
const translations = [];
const fields = [
  ["data-i18n", null],
  ["data-i18n-label", "aria-label"],
  ["data-i18n-alt", "alt"],
  ["data-i18n-content", "content"],
  ["data-i18n-href", "href"],
];

for (const [marker, attribute] of fields) {
  document.querySelectorAll(`[${marker}]`).forEach((element) => {
    const key = element.getAttribute(marker);
    const es = attribute ? element.getAttribute(attribute) : element.textContent;
    translations.push({ element, attribute, es, en: english[key] });
  });
}

const setLanguage = (language) => {
  document.documentElement.lang = language;
  document.querySelector("[data-i18n-href='cvPath']").hreflang = language;
  for (const entry of translations) {
    const value = entry[language] ?? entry.es;
    if (entry.attribute) {
      entry.element.setAttribute(entry.attribute, value);
    } else {
      entry.element.textContent = value;
    }
  }

  languageLinks.forEach((link) => {
    if (link.lang === language) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
  updateThemeToggle();
};

const getInitialLanguage = () => {
  const requested = new URLSearchParams(location.search).get("lang");
  if (requested === "en" || requested === "es") {
    return requested;
  }
  try {
    return localStorage.getItem(languageKey) === "en" ? "en" : "es";
  } catch {
    return "es";
  }
};

languageLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    setLanguage(link.lang);

    const url = new URL(location.href);
    url.searchParams.set("lang", link.lang);
    history.replaceState(history.state, "", url);
    try {
      localStorage.setItem(languageKey, link.lang);
    } catch {
      // La URL conserva el idioma aunque el navegador bloquee el almacenamiento.
    }
  });
});

setLanguage(getInitialLanguage());

document.querySelectorAll(".project-card__more").forEach((button) => {
  const dialog = document.getElementById(button.getAttribute("aria-controls"));
  const content = dialog.querySelector(".project-dialog__body");

  button.addEventListener("click", () => {
    dialog.showModal();
    content.scrollTop = 0;
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
});
