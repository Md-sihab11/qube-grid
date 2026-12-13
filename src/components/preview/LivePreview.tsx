"use client";

import { useTheme } from "../../hooks/useTheme";
import { StoreHeader } from "./sections/StoreHeader";
import { StoreHero } from "./sections/StoreHero";
import { FeaturedProducts } from "./sections/FeaturedProducts";
import { StoreFooter } from "./sections/StoreFooter";
import { AnnouncementBar } from "./sections/AnnouncementBar";

export const LivePreview = () => {
  const { theme } = useTheme();

  // Apply CSS variables
  const style: React.CSSProperties = {
    "--theme-primary": theme.general.primaryColor,
    "--theme-secondary": theme.general.secondaryColor,
    "--theme-font-family": theme.general.fontFamily === "classic" 
      ? "ui-serif, serif" 
      : theme.general.fontFamily === "mono" 
      ? "ui-monospace, monospace" 
      : "var(--font-sans), sans-serif",
  } as React.CSSProperties;

  return (
    <div
      className="min-h-full font-sans transition-all duration-500 ease-in-out"
      style={{
        ...style,
        fontFamily: "var(--theme-font-family)",
      }}
    >
      <AnnouncementBar />
      <StoreHeader />
      <main className="space-y-16">
        <StoreHero />
        <FeaturedProducts />
      </main>
      <StoreFooter />
    </div>
  );
};
