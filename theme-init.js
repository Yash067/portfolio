(function () {
  const STORAGE_KEY = "yash-portfolio-theme";
  const NAME_PREFIX = "yash-theme:";

  function readSavedTheme() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "light" || stored === "dark") return stored;
    } catch {
      // Ignore storage access errors
    }
    if (window.name && window.name.startsWith(NAME_PREFIX)) {
      const named = window.name.slice(NAME_PREFIX.length);
      if (named === "light" || named === "dark") return named;
    }
    return "dark";
  }

  function applyTheme(theme) {
    const safe = theme === "light" ? "light" : "dark";
    const root = document.documentElement;
    root.setAttribute("data-theme", safe);
    root.style.colorScheme = safe;
    window.name = `${NAME_PREFIX}${safe}`;
    try {
      localStorage.setItem(STORAGE_KEY, safe);
    } catch {
      // Ignore storage write errors
    }
    return safe;
  }

  applyTheme(readSavedTheme());
  window.YASH_THEME = { read: readSavedTheme, apply: applyTheme, storageKey: STORAGE_KEY };
})();
