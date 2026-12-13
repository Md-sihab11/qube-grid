"use client";

import { useTheme } from "../../../hooks/useTheme";

interface StoreHeroProps {
  className?: string;
}

export const StoreHero = ({ className }: StoreHeroProps) => {
  const { theme } = useTheme();
  const { hero } = theme;

  if (!hero.enabled) {
    return null;
  }

  return (
    <section
      className={`bg-zinc-50 py-16 ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-zinc-900 mb-2">
          {hero.heading}
        </h2>
        <p className="text-zinc-600 text-lg mb-8">
          {hero.subheading}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            className={`px-6 py-3 rounded-md font-medium text-white transition-colors bg-zinc-900 hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-400 focus:ring-offset-2`}
          >
            {hero.buttonText}
          </button>
          <a
            href={hero.buttonUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`px-6 py-3 rounded-md font-medium text-zinc-900 transition-colors hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-400 focus:ring-offset-2`}
          >
            →
          </a>
        </div>
      </div>
    </section>
  );
};
