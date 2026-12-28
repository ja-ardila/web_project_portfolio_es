document.querySelector("#current-year").textContent = new Date().getFullYear();

const themeToggle = document.querySelector(".theme-toggle");
const themeToggleIcon = document.querySelector(".theme-toggle__icon");
const themeToggleLabel = document.querySelector(".theme-toggle__label");
const colorSchemeQuery = window.matchMedia("(prefers-color-scheme: dark)");

const updateThemeToggle = () => {
  const isDark = document.documentElement.dataset.theme === "dark";
  const nextThemeLabel = isDark ? "claro" : "oscuro";

  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", `Cambiar a tema ${nextThemeLabel}`);
  themeToggleIcon.textContent = isDark ? "☀" : "☾";
  themeToggleLabel.textContent = `Tema ${nextThemeLabel}`;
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

updateThemeToggle();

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
