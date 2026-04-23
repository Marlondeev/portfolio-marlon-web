const STORAGE_KEY = "marlon-bootstrap-theme";
const root = document.documentElement;
const toggleButton = document.getElementById("themeToggle");

function updateToggle(theme) {
  const icon = toggleButton.querySelector("i");
  const label = toggleButton.querySelector("span");
  const isDark = theme === "dark";

  icon.className = isDark ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
  label.textContent = isDark ? "Tema claro" : "Tema escuro";
  toggleButton.setAttribute(
    "aria-label",
    isDark ? "Ativar tema claro" : "Ativar tema escuro"
  );
}

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  localStorage.setItem(STORAGE_KEY, theme);
  updateToggle(theme);
}

function getInitialTheme() {
  const savedTheme = localStorage.getItem(STORAGE_KEY);

  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

toggleButton.addEventListener("click", () => {
  const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
});

applyTheme(getInitialTheme());
