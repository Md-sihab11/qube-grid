"use client";

import { useTheme } from "../../hooks/useTheme";
import { RotateCcw } from "lucide-react";

export const EditorHeader = () => {
  const { dispatch } = useTheme();

  const handleReset = () => {
    if (confirm("Are you sure you want to reset all theme settings to default?")) {
      dispatch({ type: "RESET_THEME" });
    }
  };

  return (
    <header className="h-16 border-b border-zinc-200 bg-white px-6 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-3">
        <div className="bg-charcoal text-ivory font-bold p-1.5 rounded flex items-center justify-center w-8 h-8">
          QG
        </div>
        <h1 className="font-semibold text-lg tracking-tight text-charcoal">QubeGrid</h1>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={handleReset}
          className="flex items-center gap-2 text-sm text-zinc-500 hover:text-charcoal px-3 py-2 rounded-md hover:bg-zinc-50 transition-all duration-200 font-medium"
        >
          <RotateCcw className="w-4 h-4" />
          Reset Defaults
        </button>
      </div>
    </header>
  );
};
