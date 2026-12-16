
import type { ThemeConfig } from "../types/theme";
import { normalizeTheme } from "./theme-utils";

const STORAGE_KEY = "qubegrid-theme-v1";

export const getStoredTheme = (): ThemeConfig | null => {
  if (typeof window === "undefined") return null;

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);

    if (!stored) return null;

    const parsed: unknown = JSON.parse(stored);

    return normalizeTheme(parsed);
  } catch {
    // Invalid data is treated as an empty theme rather than crashing the app.
    return null;
  }
};

export const saveStoredTheme = (theme: ThemeConfig): void => {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(theme)
    );
  } catch {
    // A browser may reject large Data URLs when localStorage is full. Keep the
    // text/settings state persisted and leave the image available in memory.
    try {
      const fallbackTheme: ThemeConfig = {
        ...theme,
        header: { ...theme.header, logoUrl: theme.header.logoUrl.startsWith("data:") ? "" : theme.header.logoUrl },
        hero: { ...theme.hero, backgroundImage: theme.hero.backgroundImage.startsWith("data:") ? "" : theme.hero.backgroundImage },
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fallbackTheme));
    } catch {
      // Storage is optional; the editor remains usable for the current session.
    }
  }
};
