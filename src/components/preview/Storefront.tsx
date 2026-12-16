
"use client";

import { LivePreview } from "./LivePreview";

interface StorefrontProps {
  isMobile?: boolean;
}

export const Storefront = ({
  isMobile = false,
}: StorefrontProps) => {
  return (
    <section
      aria-label="Live storefront canvas"
      className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-[#EEECE6]"
    >
      <div
        className={`
          flex min-h-0 min-w-0 flex-1
          items-start justify-center
          overflow-auto
          p-3 sm:p-5 lg:p-6
        `}
      >
        <div
          className={`
            relative min-w-0 w-full bg-white
            transition-all duration-300 ease-in-out
            ${
              isMobile
                ? "my-auto flex h-[min(844px,calc(100%-16px))] max-h-[844px] max-w-[390px] flex-col overflow-hidden rounded-[30px] border-[6px] border-[#202820] shadow-2xl"
                : "max-w-[1440px] overflow-hidden rounded-xl border border-border shadow-lg"
            }
          `}
        >
          {isMobile && (
            <div className="flex h-7 shrink-0 items-center justify-center bg-[#202820] text-[10px] font-medium tracking-[0.15em] text-white">
              MOBILE PREVIEW · 390 × 844
            </div>
          )}

          <div
            className={`
              min-h-0 min-w-0 w-full
              ${
                isMobile
                  ? "hide-scrollbar flex-1 overflow-x-hidden overflow-y-auto overscroll-contain"
                  : "overflow-hidden"
              }
            `}
          >
            <LivePreview />
          </div>
        </div>
      </div>
    </section>
  );
};
