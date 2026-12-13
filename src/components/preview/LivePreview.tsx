"use client";

import { useTheme } from "../../hooks/useTheme";
import { StoreHeader } from "./sections/StoreHeader";
import { StoreHero } from "./sections/StoreHero";
import { FeaturedProducts } from "./sections/FeaturedProducts";
import { StoreFooter } from "./sections/StoreFooter";
import { AnnouncementBar } from "./sections/AnnouncementBar";

interface LivePreviewProps {
  className?: string;
}

export const LivePreview = ({ className }: LivePreviewProps) => {
  const { theme } = useTheme();

  // Apply CSS variables for dynamic theme styling
  const style: React.CSSProperties & Record<string, string> = {
    "--theme-primary": theme.general.primaryColor,
    "--theme-secondary": theme.general.secondaryColor,
    "--theme-font-family": theme.general.fontFamily,
  };

  return (
    <div
      className={`min-h-full bg-white shadow-xl rounded-lg overflow-hidden border border-zinc-200 ${className}`}
      style={style}
    >
      <AnnouncementBar />
      <StoreHeader />
      <main>
        <StoreHero />
        <FeaturedProducts />
      </main>
      <StoreFooter />
    </div>
  );
};
