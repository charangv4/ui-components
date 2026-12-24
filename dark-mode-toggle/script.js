/* =========================
   Theme Toggle Controller
   ========================= */
const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
  const syncThemeState = () => {
    document.body.classList.toggle("dark-mode", themeToggle.checked);
  };

  // Sync on initial load in case the browser restores checkbox state across reloads
  syncThemeState();
  themeToggle.addEventListener("change", syncThemeState);
}
