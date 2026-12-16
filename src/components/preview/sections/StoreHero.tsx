
"use client";

import { ArrowUpRight } from "lucide-react";
import { useTheme } from "../../../hooks/useTheme";
import { getSafeSectionLink, isValidImageSource } from "../../../lib/theme-utils";

interface StoreHeroProps {
  className?: string;
}

export const StoreHero = ({
  className = "",
}: StoreHeroProps) => {
  const { theme } = useTheme();
  const { hero } = theme;

  if (!hero.enabled) return null;

  const bgImage = hero.backgroundImage.trim()
    ? hero.backgroundImage
    : "https://images.unsplash.com/photo-1441986300917-64674bd600d8";

  return (
    <section
      id="hero"
      aria-label="Store introduction"
      className={`
        relative isolate flex min-h-[430px]
        items-center justify-center overflow-hidden
        bg-forest text-white
        sm:min-h-[520px]
        lg:min-h-[600px]
        ${className}
      `}
    >
      {/* Background image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 scale-[1.03] bg-cover bg-center bg-no-repeat transition-transform duration-[1200ms] ease-out"
        style={{
          backgroundImage: isValidImageSource(bgImage)
            ? `url(${JSON.stringify(bgImage)})`
            : undefined,
        }}
      />

      {/* Image overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/45 via-black/35 to-black/55"
      />

      {/* Decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_10%,rgba(0,0,0,0.22)_100%)]"
      />

      {/* Hero content */}
      <div className="mx-auto w-full max-w-4xl px-5 py-20 text-center sm:px-8 sm:py-24 lg:py-28">

        {/* Editorial label */}
        <div className="mb-6 flex items-center justify-center gap-3">
          <span className="h-px w-7 bg-white/60" />

          <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-white/85 sm:text-[10px]">
            Discover the collection
          </span>

          <span className="h-px w-7 bg-white/60" />
        </div>

        {hero.heading && (
          <h1 className="mx-auto max-w-4xl break-words font-serif text-4xl font-normal leading-[1.12] tracking-[-0.035em] text-white drop-shadow-sm sm:text-5xl lg:text-7xl">
            {hero.heading}
          </h1>
        )}

        {hero.subheading && (
          <p className="mx-auto mt-6 max-w-xl break-words text-xs font-normal leading-7 tracking-wide text-white/85 sm:text-sm sm:leading-8 lg:text-base">
            {hero.subheading}
          </p>
        )}

        {hero.buttonText && (
          <div className="mt-9 flex justify-center">
            <a
              href={getSafeSectionLink(hero.buttonUrl)}
              className="group inline-flex min-h-12 items-center justify-center gap-3 bg-white px-7 py-3.5 text-[10px] font-semibold uppercase tracking-[0.17em] text-forest shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-champagne hover:text-champagne-ink hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-forest sm:px-9"
            >
              {hero.buttonText}

              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        )}

        {/* Bottom decorative detail */}
        <div className="mt-14 flex justify-center">
          <span className="h-8 w-px bg-gradient-to-b from-white/70 to-transparent" />
        </div>
      </div>
    </section>
  );
};
