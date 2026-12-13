"use client";

import { useTheme } from "../../../hooks/useTheme";

interface StoreFooterProps {
  className?: string;
}

export const StoreFooter = ({ className }: StoreFooterProps) => {
  const { theme } = useTheme();
  const { footer } = theme;

  return (
    <footer
      className={`border-t border-zinc-200 bg-white py-8 ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-6">
          <div>
            <h3 className="text-xl font-bold text-zinc-900 mb-3">
              Northstar Goods
            </h3>
            <p className="text-zinc-500 text-sm">
              {footer.description}
            </p>
          </div>

          <div>
            <h4 className="text-semibold text-zinc-700 mb-3">Follow Us</h4>
            {footer.socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-zinc-600 hover:text-zinc-900 transition-colors text-sm"
              >
                {social.platform}
              </a>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-zinc-100 text-center text-zinc-500 text-sm">
          {footer.copyright}
        </div>
      </div>
    </footer>
  );
};
