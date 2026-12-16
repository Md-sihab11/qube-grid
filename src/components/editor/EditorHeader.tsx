
"use client";

import { useTheme } from "../../hooks/useTheme";
import {
  Menu,
  RotateCcw,
  PanelLeftClose,
  PanelLeftOpen,
  LayoutDashboard,
  Undo2,
  Redo2,
} from "lucide-react";

interface EditorHeaderProps {
  onToggleSidebar: () => void;
  isSidebarOpen: boolean;
}

export const EditorHeader = ({
  onToggleSidebar,
  isSidebarOpen,
}: EditorHeaderProps) => {
  const {
    theme,
    dispatch,
    undo,
    redo,
    canUndo,
    canRedo,
  } = useTheme();

  const handleReset = () => {
    const confirmed = window.confirm(
      "Are you sure you want to reset all theme settings? This action cannot be undone."
    );

    if (confirmed) {
      dispatch({ type: "RESET_THEME" });
    }
  };

  const actionClass =
    "flex h-9 w-9 items-center justify-center rounded-lg border border-border text-stone transition-colors hover:bg-surface-secondary hover:text-maroon disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon/30";

  return (
    <header className="relative z-50 flex h-16 shrink-0 items-center justify-between border-b border-border bg-white px-3 sm:px-5 lg:px-6">
      {/* Brand */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={
            isSidebarOpen
              ? "Collapse customization panel"
              : "Open customization panel"
          }
          aria-expanded={isSidebarOpen}
          className={actionClass}
        >
          <span className="hidden lg:block">
            {isSidebarOpen ? (
              <PanelLeftClose size={18} />
            ) : (
              <PanelLeftOpen size={18} />
            )}
          </span>
          <span className="lg:hidden">
            <Menu size={18} />
          </span>
        </button>

        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-forest text-xs font-bold tracking-tight text-ivory shadow-sm">
          QG
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="truncate text-sm font-bold tracking-tight text-forest">
              QubeGrid
            </h1>
            <span className="hidden rounded-md border border-border bg-surface-secondary px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-stone sm:inline-flex">
              Studio
            </span>
          </div>

          <div className="flex min-w-0 items-center gap-1.5">
            <LayoutDashboard className="h-3 w-3 shrink-0 text-sage" />
            <span className="truncate text-[11px] text-stone">
              {theme.general.storeName || "Untitled Store"}
            </span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex shrink-0 items-center gap-2">
        <div className="hidden items-center gap-1.5 rounded-full bg-surface-secondary px-3 py-1.5 sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-success" />
          <span className="text-[10px] font-medium text-stone">
            Theme editor
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={undo}
            disabled={!canUndo}
            aria-label="Undo last change"
            title="Undo"
            className={actionClass}
          >
            <Undo2 size={16} />
          </button>

          <button
            type="button"
            onClick={redo}
            disabled={!canRedo}
            aria-label="Redo change"
            title="Redo"
            className={actionClass}
          >
            <Redo2 size={16} />
          </button>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="flex h-9 items-center gap-2 rounded-lg border border-border px-3 text-xs font-semibold text-stone transition-colors hover:border-maroon/20 hover:bg-maroon/5 hover:text-maroon"
        >
          <RotateCcw size={14} />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>
    </header>
  );
};
