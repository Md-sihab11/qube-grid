"use client";

import { useState } from "react";
import { LivePreview } from "./LivePreview";
import { PreviewToolbar } from "./PreviewToolbar";

export const Storefront = () => {
  const [isMobile, setIsMobile] = useState(false);

  return (
    <div className="flex flex-col h-full bg-zinc-100">
      <PreviewToolbar isMobile={isMobile} onToggleMobile={() => setIsMobile((prev) => !prev)} />

      <div className="flex-1 overflow-y-auto p-6 md:p-12 flex items-start justify-center">
        <div
          className={`transition-all duration-300 ease-in-out ${
            isMobile ? "w-[380px] shadow-2xl rounded-2xl border-4 border-zinc-800 bg-white overflow-hidden my-4" : "w-full max-w-6xl shadow-sm"
          }`}
        >
          {isMobile && (
            <div className="bg-zinc-800 text-white text-xs py-1 text-center font-mono select-none">
              iPhone 15 Pro · 380px Viewport
            </div>
          )}
          <LivePreview />
        </div>
      </div>
    </div>
  );
};
