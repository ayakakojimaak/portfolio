import { useSyncExternalStore } from "react";
import { STORAGE_KEY } from "@/lib/theme-script";

export type Theme = "light" | "dark";

const EVENT = "themechange";

const subscribe = (onChange: () => void) => {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
};

const getSnapshot = (): Theme => (document.documentElement.classList.contains("dark") ? "dark" : "light");

/** Current theme (the server and the hydration pass see "light") and a setter. */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, () => "light" as Theme);

  const setTheme = (next: Theme) => {
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {}
    window.dispatchEvent(new Event(EVENT));
  };

  return { theme, setTheme };
}
