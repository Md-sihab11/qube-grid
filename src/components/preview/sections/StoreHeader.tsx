"use client";

import { useTheme } from "../../../hooks/useTheme";
import Image from "next/image";

interface StoreHeaderProps {
  className?: string;
}

export const StoreHeader = ({ className }: StoreHeaderProps) => {
  const { theme } = useTheme();
  const { general, header } = theme;

  return (
    <header
      className={`border-b border-zinc-200 bg-white px-4 py-4 ${className}`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div
            className={`w-10 h-10 rounded flex items-center justify-center font-bold text-zinc-100 ${
              !header.logoUrl ? "bg-zinc-300" : ""
            }`}
          >
            {general.storeName.split(" ")[0][0]}
          </div>
          {!header.logoUrl ? (
            <div>
              <span className="text-xl font-semibold">{general.storeName}</span>
            </div>
          ) : (
            <div className="relative">
              <Image
                src={header.logoUrl}
                alt={general.storeName}
                width={120}
                height={36}
                className="object-contain"
              />
            </div>
          )}
        </div>

        <nav className="flex gap-6 text-zinc-600 text-sm font-medium">
          {header.menuItems.map((item, index) => (
            <span key={index}>
              <a
                href="#"
                className="hover:text-zinc-900 transition-colors"
              >
                {item}
              </a>
            </span>
          ))}
        </nav>
      </div>
    </header>
  );
};
