import { ThemeConfig } from "../types/theme";
import { normalizeTheme } from "./theme-utils";

const STORAGE_KEY = "qubegrid-theme-v1";

export const getStoredTheme = (): ThemeConfig | null => {
  if (typeof window === "undefined") return null;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    return normalizeTheme(JSON.parse(stored));
  } catch (error) {
    console.error("Failed to load theme from LocalStorage", error);
    return null;
  }
};

export const saveStoredTheme = (theme: ThemeConfig): void => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(theme));
  } catch (error) {
    console.error("Failed to save theme to LocalStorage", error);
  }
};
