export const STORAGE_KEY = "theme";

/**
 * Runs in <head> before first paint (rendered from the server layout) so the `dark` class is
 * applied without a flash. Same storage key as before, so saved preferences keep working.
 */
export const themeInitScript = `try{if(localStorage.getItem("${STORAGE_KEY}")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;
