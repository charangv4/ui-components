(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");

  // Guard prevents a runtime error if this script is ever loaded on a page without the toggle
  if (!themeToggle) return;

  const STORAGE_KEY = "editorial_brief_theme";

  function applyTheme(mode) {
    root.setAttribute("data-theme", mode);
    document.body.classList.toggle("dark-mode", mode === "dark");
    themeToggle.checked = mode === "dark";
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch (e) {}
  }

  let initialTheme = "light";
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      initialTheme = saved;
    }
  } catch (e) {}

  applyTheme(initialTheme);

  themeToggle.addEventListener("change", () => {
    applyTheme(themeToggle.checked ? "dark" : "light");
  });
})();
