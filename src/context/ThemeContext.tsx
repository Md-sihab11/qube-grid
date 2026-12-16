
"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useReducer,
  useState,
  type ReactNode,
  type Dispatch,
} from "react";

import type { ThemeConfig } from "../types/theme";
import { defaultTheme } from "../data/defaultTheme";
import { themeReducer, type ThemeAction } from "./themeReducer";
import { getStoredTheme, saveStoredTheme } from "../lib/storage";

interface HistoryState {
  past: ThemeConfig[];
  present: ThemeConfig;
  future: ThemeConfig[];
  lastChange?: { key: string; at: number };
}

type HistoryAction =
  | { type: "APPLY"; action: ThemeAction; coalesceKey?: string }
  | { type: "UNDO" }
  | { type: "REDO" }
  | { type: "HYDRATE"; theme: ThemeConfig };

interface ThemeContextType {
  theme: ThemeConfig;
  dispatch: Dispatch<ThemeAction>;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  isLoaded: boolean;
}

const initialHistory: HistoryState = {
  past: [],
  present: structuredClone(defaultTheme),
  future: [],
  lastChange: undefined,
};

const historyReducer = (
  state: HistoryState,
  action: HistoryAction
): HistoryState => {
  switch (action.type) {
    case "APPLY": {
      const nextTheme = themeReducer(state.present, action.action);

      if (nextTheme === state.present) return state;

      const now = Date.now();
      const canCoalesce = Boolean(
        action.coalesceKey &&
          state.lastChange?.key === action.coalesceKey &&
          now - state.lastChange.at < 600
      );

      return {
        past: canCoalesce
          ? state.past
          : [...state.past, state.present].slice(-50),
        present: nextTheme,
        future: [],
        lastChange: action.coalesceKey
          ? { key: action.coalesceKey, at: now }
          : undefined,
      };
    }

    case "UNDO": {
      if (!state.past.length) return state;

      return {
        past: state.past.slice(0, -1),
        present: state.past[state.past.length - 1],
        future: [state.present, ...state.future],
        lastChange: undefined,
      };
    }

    case "REDO": {
      if (!state.future.length) return state;

      return {
        past: [...state.past, state.present].slice(-50),
        present: state.future[0],
        future: state.future.slice(1),
        lastChange: undefined,
      };
    }

    case "HYDRATE":
      return {
        past: [],
        present: action.theme,
        future: [],
        lastChange: undefined,
      };

    default:
      return state;
  }
};

export const ThemeContext = createContext<ThemeContextType | undefined>(
  undefined
);

export const ThemeProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [history, historyDispatch] = useReducer(
    historyReducer,
    initialHistory
  );

  const [isLoaded, setIsLoaded] = useState(false);

  const dispatch = useCallback((action: ThemeAction) => {
    historyDispatch({
      type: "APPLY",
      action,
      coalesceKey: action.type.startsWith("UPDATE_") ? action.type : undefined,
    });
  }, []);

  const undo = useCallback(() => {
    historyDispatch({ type: "UNDO" });
  }, []);

  const redo = useCallback(() => {
    historyDispatch({ type: "REDO" });
  }, []);

  useEffect(() => {
    const hydrationId = window.setTimeout(() => {
      const savedTheme = getStoredTheme();

      if (savedTheme) {
        historyDispatch({
          type: "HYDRATE",
          theme: savedTheme,
        });
      }

      setIsLoaded(true);
    }, 0);

    return () => window.clearTimeout(hydrationId);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    saveStoredTheme(history.present);
  }, [history.present, isLoaded]);

  return (
    <ThemeContext.Provider
      value={{
        theme: history.present,
        dispatch,
        undo,
        redo,
        canUndo: history.past.length > 0,
        canRedo: history.future.length > 0,
        isLoaded,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
