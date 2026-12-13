"use client";

import { createContext, useReducer, useEffect, ReactNode, useState } from "react";
import { ThemeConfig } from "../types/theme";
import { defaultTheme } from "../data/defaultTheme";
import { themeReducer, ThemeAction } from "./themeReducer";
import { getStoredTheme, saveStoredTheme } from "../lib/storage";

interface ThemeContextType {
  theme: ThemeConfig;
  dispatch: React.Dispatch<ThemeAction>;
  isLoaded: boolean;
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, dispatch] = useReducer(themeReducer, defaultTheme);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedTheme = getStoredTheme();
    if (savedTheme) {
      dispatch({ type: "UPDATE_GENERAL", payload: savedTheme.general });
      dispatch({ type: "UPDATE_HEADER", payload: savedTheme.header });
      dispatch({ type: "UPDATE_HERO", payload: savedTheme.hero });
      dispatch({ type: "UPDATE_FEATURED_PRODUCTS", payload: savedTheme.featuredProducts });
      dispatch({ type: "UPDATE_FOOTER", payload: savedTheme.footer });
    }
    // Small delay to ensure hydration is complete and avoids set-state-in-effect warning
    const timeout = setTimeout(() => setIsLoaded(true), 0);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      saveStoredTheme(theme);
    }
  }, [theme, isLoaded]);

  return (
    <ThemeContext.Provider value={{ theme, dispatch, isLoaded }}>
      {children}
    </ThemeContext.Provider>
  );
};
