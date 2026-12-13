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
    <section
      className={`p-4 md:p-8 ${className}`}
      style={style}
    >
      <AnnouncementBar className="mb-6" />

      <StoreHeader />

      <StoreHero className="mt-8" />

      <FeaturedProducts className="mt-8" />

      <StoreFooter className="mt-8" />
    </section>
  );
};
