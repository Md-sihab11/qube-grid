
"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import {
  Menu,
  X,
  ShoppingBag,
  Search,
  ArrowUpRight,
} from "lucide-react";

import { useTheme } from "@/hooks/useTheme";
import { isValidImageSource } from "@/lib/theme-utils";

export const StoreHeader = () => {
  const { theme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { storeName } = theme.general;
  const { logoUrl, menuItems } = theme.header;

  return (
    <header id="header" className="relative z-30 w-full border-b border-black/5 bg-white">
      <div className="mx-auto flex min-h-[64px] w-full max-w-[1440px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-10">
        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="flex size-9 shrink-0 items-center justify-center rounded-full text-[#202820] transition-colors hover:bg-[#F4F1EA] lg:hidden"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="store-mobile-navigation"
        >
          {isMenuOpen ? (
            <X size={21} />
          ) : (
            <Menu size={21} />
          )}
        </button>

        {/* Store logo */}
        <a
          href="#storefront-top"
          className="flex min-w-0 flex-1 items-center justify-center lg:flex-none lg:justify-start"
          aria-label={`${storeName} home`}
        >
          {isValidImageSource(logoUrl) ? (
            <div className="relative h-9 w-28 shrink-0">
              <img
                src={logoUrl}
                alt={storeName}
                className="h-full w-full object-contain object-center lg:object-left"
              />
            </div>
          ) : (
            <span className="truncate font-serif text-base font-bold tracking-[0.12em] text-[#202820] sm:text-lg">
              {storeName}
            </span>
          )}
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {menuItems.map((item, index) => (
            <a
              key={`${item}-${index}`}
              href="#products"
              className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.14em] text-[#77796F] transition-colors hover:text-[#202820]"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Header actions */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            type="button"
            aria-label="Search (preview only)"
            className="flex size-9 items-center justify-center rounded-full text-[#202820] transition-colors hover:bg-[#F4F1EA]"
          >
            <Search size={18} strokeWidth={1.6} />
          </button>

          <button
            type="button"
            aria-label="Shopping bag (preview only)"
            className="flex size-9 items-center justify-center rounded-full text-[#202820] transition-colors hover:bg-[#F4F1EA]"
          >
            <ShoppingBag size={18} strokeWidth={1.6} />
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      <div
        id="store-mobile-navigation"
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out lg:hidden ${
          isMenuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <nav
            aria-label="Mobile navigation"
            className="border-t border-black/5 bg-[#FAF9F6] px-5 py-2"
          >
            {menuItems.map((item, index) => (
              <a
                key={`${item}-${index}`}
                href="#products"
                onClick={() => setIsMenuOpen(false)}
                className="flex min-h-12 items-center justify-between border-b border-black/5 text-xs font-medium uppercase tracking-[0.14em] text-[#202820] last:border-b-0"
              >
                {item}
                <ArrowUpRight size={15} className="text-[#B59A70]" />
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};
