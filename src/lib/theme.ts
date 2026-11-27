// Theme settings shared by the root layout and the ThemeToggle component.

export const THEME_STORAGE_KEY = "theme";

// Runs in <head> before the page paints, so there is no flash of the wrong theme.
// Uses the saved choice, or the device setting if nothing is saved yet.
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
