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
    <header className="h-14 border-b border-zinc-200 bg-white px-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="bg-zinc-900 text-white font-bold p-1 rounded">QG</div>
        <h1 className="font-semibold text-sm">QubeGrid Theme Editor</h1>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 text-xs text-zinc-600 hover:text-zinc-900 px-3 py-1.5 rounded-md hover:bg-zinc-100 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Defaults
        </button>
      </div>
    </header>
  );
};
