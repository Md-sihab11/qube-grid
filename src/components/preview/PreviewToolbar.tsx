
"use client";

import { Monitor, Smartphone, Eye } from "lucide-react";

interface PreviewToolbarProps {
  className?: string;
  isMobile?: boolean;
  onToggleMobile?: (mobile: boolean) => void;
}

export const PreviewToolbar = ({
  className = "",
  isMobile = false,
  onToggleMobile,
}: PreviewToolbarProps) => {
  return (
    <div
      className={`relative z-10 flex min-h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-white px-3 py-2.5 sm:px-5 ${className}`}
    >
      {/* Preview identity */}
      <div className="flex min-w-0 items-center gap-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-secondary text-forest">
          <Eye className="h-4 w-4" />
        </div>

        <div className="min-w-0">
          <h2 className="truncate text-xs font-semibold text-forest sm:text-sm">
            Storefront Preview
          </h2>
          <p className="hidden text-[10px] text-stone sm:block">
            See your changes in real time
          </p>
        </div>
      </div>

      {/* Viewport controls */}
      <div
        className="flex shrink-0 items-center gap-1 rounded-lg border border-border bg-surface-secondary p-1"
        aria-label="Preview viewport"
      >
        <button
          type="button"
          onClick={() => onToggleMobile?.(false)}
          aria-label="Switch to desktop preview"
          aria-pressed={!isMobile}
          className={`flex h-8 items-center justify-center gap-2 rounded-md px-2.5 text-xs font-medium transition-all sm:px-3 ${
            !isMobile
              ? "bg-white text-maroon shadow-sm"
              : "text-stone hover:text-forest"
          }`}
        >
          <Monitor className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Desktop</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleMobile?.(true)}
          aria-label="Switch to mobile preview"
          aria-pressed={isMobile}
          className={`flex h-8 items-center justify-center gap-2 rounded-md px-2.5 text-xs font-medium transition-all sm:px-3 ${
            isMobile
              ? "bg-white text-maroon shadow-sm"
              : "text-stone hover:text-forest"
          }`}
        >
          <Smartphone className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Mobile</span>
        </button>
      </div>
    </div>
  );
};
