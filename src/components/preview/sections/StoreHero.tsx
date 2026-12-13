"use client";

import { useTheme } from "../../../hooks/useTheme";

interface StoreHeroProps {
  className?: string;
}

export const StoreHero = ({ className = "" }: StoreHeroProps) => {
  const { theme } = useTheme();
  const { hero } = theme;

  if (!hero.enabled) {
    return null;
  }

  const bgImage = hero.backgroundImage.trim()
    ? hero.backgroundImage
    : "https://images.unsplash.com/photo-1441986300917-64674bd600d8";

  return (
    <section className={`relative min-h-[480px] md:min-h-[560px] flex items-center justify-center overflow-hidden bg-zinc-900 ${className}`}>
      {/* Background Image with Dark Overlay for contrast */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-700 transform scale-105"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      <div className="absolute inset-0 bg-black/40 backdrop-brightness-90" />

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto text-center px-6 py-20 text-white space-y-6">
        {hero.heading && (
          <h1 className="text-4xl md:text-6xl font-serif font-normal tracking-tight leading-tight drop-shadow-md">
            {hero.heading}
          </h1>
        )}

        {hero.subheading && (
          <p className="text-sm md:text-base text-zinc-200 font-light max-w-xl mx-auto leading-relaxed tracking-wide">
            {hero.subheading}
          </p>
        )}

        {hero.buttonText && (
          <div className="pt-4">
            <a
              href={hero.buttonUrl || "#products"}
              className="inline-block px-8 py-3.5 text-xs font-semibold uppercase tracking-widest text-black bg-white hover:bg-zinc-100 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              {hero.buttonText}
            </a>
          </div>
        )}
      </div>
    </section>
  );
};
