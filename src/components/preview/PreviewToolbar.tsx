"use client";

import { Monitor, Smartphone } from "lucide-react";

interface PreviewToolbarProps {
  className?: string;
  isMobile?: boolean;
  onToggleMobile?: () => void;
}

export const PreviewToolbar = ({ className, isMobile, onToggleMobile }: PreviewToolbarProps) => {
  return (
    <div
      className={`flex items-center justify-between px-6 py-3.5 bg-white border-b border-zinc-200 shadow-xs ${className}`}
    >
      <div className="flex items-center gap-3 text-zinc-600 text-sm">
        <span className="font-semibold text-charcoal">Storefront Preview</span>
        <span className="text-zinc-300">|</span>
        <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-medium">
          {isMobile ? (
            <>
              <Smartphone className="w-3.5 h-3.5 text-charcoal" />
              <span>Mobile View (380px)</span>
            </>
          ) : (
            <>
              <Monitor className="w-3.5 h-3.5 text-charcoal" />
              <span>Desktop View (Fluid)</span>
            </>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobile}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
            isMobile
              ? "bg-charcoal text-white shadow-xs"
              : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
          }`}
        >
          {isMobile ? <Monitor className="w-3.5 h-3.5" /> : <Smartphone className="w-3.5 h-3.5" />}
          {isMobile ? "Switch to Desktop" : "Switch to Mobile"}
        </button>
      </div>
    </div>
  );
};
