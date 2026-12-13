"use client";

import { useState } from "react";
import { Toggle } from "../ui/Toggle";

interface PreviewToolbarProps {
  className?: string;
}

export const PreviewToolbar = ({ className }: PreviewToolbarProps) => {
  const [isMobile, setIsMobile] = useState(false);

  return (
    <div
      className={`flex items-center justify-between px-4 py-3 border-b border-zinc-200 ${className}`}
    >
      <div className="flex items-center gap-4 text-zinc-600 text-sm">
        <span>QubeGrid Live Preview</span>

        {isMobile ? (
          <span className="font-medium text-zinc-700">Mobile · 375px</span>
        ) : (
          <span className="font-medium text-zinc-700">Desktop</span>
        )}
      </div>

      <Toggle
        label="Mobile"
        checked={isMobile}
        onChange={() => setIsMobile((prev) => !prev)}
      />
    </div>
  );
};
