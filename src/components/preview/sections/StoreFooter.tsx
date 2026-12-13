"use client";

import { useTheme } from "../../../hooks/useTheme";

interface StoreFooterProps {
  className?: string;
}

export const StoreFooter = ({ className = "" }: StoreFooterProps) => {
  const { theme } = useTheme();
  const { general, footer } = theme;
  const year = "2026";

  return (
    <footer className={`border-t border-stone-200 bg-stone-50 pt-16 pb-12 text-stone-600 ${className}`}>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        {/* Brand & Description */}
        <div className="space-y-4">
          <span
            className="text-xl font-serif tracking-tight font-medium uppercase"
            style={{ color: "var(--theme-primary, #000000)" }}
          >
            {general.storeName || "Store"}
          </span>
          {footer.description && (
            <p className="text-xs leading-relaxed text-stone-500 max-w-sm">
              {footer.description}
            </p>
          )}
        </div>

        {/* Quick Links */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-900">
            Customer Care
          </h4>
          <ul className="space-y-2 text-xs">
            <li><a href="#" className="hover:text-black transition-colors">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-black transition-colors">Store Policy</a></li>
            <li><a href="#" className="hover:text-black transition-colors">FAQ</a></li>
          </ul>
        </div>

        {/* Social Links */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-900">
            Connect
          </h4>
          {footer.socialLinks && footer.socialLinks.length > 0 ? (
            <div className="flex flex-col gap-2">
              {footer.socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.url.startsWith("http") ? social.url : `https://${social.url}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs hover:text-black transition-colors flex items-center gap-1.5"
                >
                  <span>{social.platform}</span>
                  <span className="text-[10px] text-stone-400">↗</span>
                </a>
              ))}
            </div>
          ) : (
            <p className="text-xs text-stone-400 italic">No social links configured</p>
          )}
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-stone-200 text-center md:text-left flex flex-col md:flex-row items-center justify-between text-[11px] text-stone-400">
        <p>{footer.copyright || `© ${year} ${general.storeName || "Store"}. All rights reserved.`}</p>
        <p className="mt-2 md:mt-0">Powered by QubeGrid Theme Customizer</p>
      </div>
    </footer>
  );
};
