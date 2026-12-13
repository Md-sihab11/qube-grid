import { ThemeConfig } from "../types/theme";
import { defaultTheme } from "../data/defaultTheme";

export const getFontFamilyStack = (font: string): string => {
  switch (font) {
    case "classic":
      return "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif";
    case "mono":
      return "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace";
    case "modern":
    default:
      return "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif";
  }
};

export const normalizeTheme = (savedTheme: unknown): ThemeConfig => {
  if (!savedTheme || typeof savedTheme !== "object") {
    return defaultTheme;
  }
  return { ...defaultTheme, ...(savedTheme as Partial<ThemeConfig>) };
};
