
"use client";

import type { CSSProperties, ReactNode } from "react";
import { useTheme } from "../../hooks/useTheme";

import { StoreHeader } from "./sections/StoreHeader";
import { StoreHero } from "./sections/StoreHero";
import { FeaturedProducts } from "./sections/FeaturedProducts";
import { StoreFooter } from "./sections/StoreFooter";
import { AnnouncementBar } from "./sections/AnnouncementBar";
import type { StorefrontSection } from "../../types/theme";

export const LivePreview = () => {
  const { theme } = useTheme();

  const fontFamily =
    theme.general.fontFamily === "classic"
      ? "Georgia, 'Times New Roman', serif"
      : theme.general.fontFamily === "mono"
        ? "ui-monospace, SFMono-Regular, monospace"
        : "var(--font-geist-sans), sans-serif";

  const previewStyle = {
    "--theme-primary": theme.general.primaryColor,
    "--theme-secondary": theme.general.secondaryColor,
    "--theme-font-family": fontFamily,
    fontFamily,
  } as CSSProperties;

  const sections: Record<StorefrontSection, ReactNode> = {
    announcement: <AnnouncementBar key="announcement" />,
    header: <StoreHeader key="header" />,
    hero: <StoreHero key="hero" />,
    featuredProducts: <FeaturedProducts key="featuredProducts" />,
    footer: <StoreFooter key="footer" />,
  };

  return (
    <div
      data-storefront-preview
      id="storefront-top"
      className="min-h-full w-full bg-white antialiased @container"
      style={previewStyle}
    >
      {theme.sectionOrder.map((section) => sections[section])}
    </div>
  );
};
