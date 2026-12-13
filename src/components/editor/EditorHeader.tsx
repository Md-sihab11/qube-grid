"use client";

import { useTheme } from "../../hooks/useTheme";
import { RotateCcw } from "lucide-react";

export const EditorHeader = () => {
  const { theme, dispatch } = useTheme();

  const handleReset = () => {
    if (confirm("Reset all settings to default?")) {
      dispatch({ type: "RESET_THEME" });
    }
  };

  return (
    <header className="h-16 border-b border-stone-200 bg-white px-6 flex items-center justify-between z-20 relative">
      <div className="flex items-center gap-3">
        <div className="bg-forest text-ivory font-bold p-1 rounded-sm flex items-center justify-center w-8 h-8">
          QG
        </div>
        <div className="flex flex-col">
          <h1 className="font-semibold text-sm tracking-tight text-forest uppercase tracking-widest">QubeGrid</h1>
          <span className="text-[10px] text-stone-500 uppercase">{theme.general.storeName}</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={handleReset}
          className="flex items-center gap-2 text-xs text-stone-500 hover:text-forest px-3 py-2 rounded-md hover:bg-zinc-50 transition-all font-medium uppercase tracking-wider"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>
    </header>
  );
};
