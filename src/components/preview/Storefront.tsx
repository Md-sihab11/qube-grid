"use client";

import { useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
import { LivePreview } from "./LivePreview";

export const Storefront = () => {
  const [isMobile, setIsMobile] = useState(false);

  return (
    <div className="flex flex-col h-full bg-ivory">
      {/* Preview Toolbar */}
      <div className="flex items-center justify-between px-6 py-3.5 bg-white border-b border-stone-200">
        <div className="flex items-center gap-3 text-xs uppercase tracking-widest font-bold text-stone-500">
          <span>Live Canvas</span>
          <span className="text-stone-300">/</span>
          <span className="text-forest">
            {isMobile ? "Mobile View (390px)" : "Desktop View"}
          </span>
        </div>

        <div className="flex items-center bg-stone-100 p-1 rounded-md border border-stone-200">
          <button
            onClick={() => setIsMobile(false)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-bold uppercase tracking-wider transition-all ${
              !isMobile
                ? "bg-white text-forest shadow-xs"
                : "text-stone-500 hover:text-forest"
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            Desktop
          </button>
          <button
            onClick={() => setIsMobile(true)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-bold uppercase tracking-wider transition-all ${
              isMobile
                ? "bg-white text-forest shadow-xs"
                : "text-stone-500 hover:text-forest"
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            Mobile
          </button>
        </div>
      </div>

      {/* Canvas Workspace */}
      <div className="flex-1 overflow-y-auto p-8 md:p-12 flex items-start justify-center">
        <div
          className={`transition-all duration-300 ease-in-out ${
            isMobile
              ? "w-[390px] shadow-2xl rounded-3xl border-[8px] border-forest bg-white overflow-hidden my-4 ring-1 ring-black/5"
              : "w-full max-w-6xl shadow-md rounded-lg border border-stone-200 bg-white overflow-hidden"
          }`}
        >
          {isMobile && (
            <div className="bg-forest text-ivory text-[10px] py-1 text-center font-mono uppercase tracking-widest select-none">
              iPhone 15 Pro Frame
            </div>
          )}
          <LivePreview />
        </div>
      </div>
    </div>
  );
};
