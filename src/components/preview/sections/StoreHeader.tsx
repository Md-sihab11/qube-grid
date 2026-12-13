"use client";

import { useTheme } from "../../../hooks/useTheme";
import Image from "next/image";

interface StoreHeaderProps {
  className?: string;
}

export const StoreHeader = ({ className = "" }: StoreHeaderProps) => {
  const { theme } = useTheme();
  const { general, header } = theme;

  return (
    <header className={`border-b border-zinc-100 bg-white/95 backdrop-blur-xs sticky top-0 z-10 transition-colors ${className}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
        {/* Brand / Logo */}
        <div className="flex-shrink-0">
          {header.logoUrl ? (
            <div className="relative h-10 w-36">
              <Image
                src={header.logoUrl}
                alt={general.storeName || "Store Logo"}
                fill
                sizes="144px"
                className="object-contain object-left"
              />
            </div>
          ) : (
            <span
              className="text-2xl font-serif tracking-tight font-medium uppercase"
              style={{ color: "var(--theme-primary, #000000)" }}
            >
              {general.storeName || "Store"}
            </span>
          )}
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest font-medium text-zinc-600">
          {header.menuItems
            .filter((item) => item.trim() !== "")
            .map((item, index) => (
              <a
                key={index}
                href="#"
                className="hover:text-black transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-black hover:after:w-full after:transition-all"
              >
                {item}
              </a>
            ))}
        </nav>

        {/* Action icons / text */}
        <div className="flex items-center gap-6 text-xs uppercase tracking-widest font-medium">
          <a href="#" className="hover:text-black transition-colors">
            Search
          </a>
          <a href="#" className="hover:text-black transition-colors">
            Cart (0)
          </a>
        </div>
      </div>
    </header>
  );
};
