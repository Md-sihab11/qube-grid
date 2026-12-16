
"use client";

import { useTheme } from "../../../hooks/useTheme";
import { ArrowUpRight } from "lucide-react";

interface StoreFooterProps {
  className?: string;
}

export const StoreFooter = ({
  className = "",
}: StoreFooterProps) => {
  const { theme } = useTheme();
  const { general, footer } = theme;

  const socialLinks = footer.socialLinks ?? [];

  return (
    <footer
      id="footer"
      className={`
        w-full border-t border-black/10
        bg-[#F5F3EE]
        text-stone-600
        ${className}
      `}
    >
      {/* Main Footer */}
      <div
        className="
          mx-auto grid w-full max-w-7xl
          grid-cols-1 justify-items-center
          gap-10 px-5 py-14
          text-center
          sm:px-8 sm:py-16
          @3xl:grid-cols-3
          @3xl:gap-12
        "
      >
        {/* Brand */}
        <div className="flex w-full max-w-sm flex-col items-center">
          <a
            href="#storefront-top"
            aria-label={`${general.storeName || "Store"} home`}
            className="inline-block"
          >
            <span
              className="
                text-xl font-semibold uppercase
                tracking-[0.08em]
                text-forest
                sm:text-2xl
              "
              style={{
                color: "var(--theme-primary, #202820)",
              }}
            >
              {general.storeName || "Store"}
            </span>
          </a>

          {footer.description && (
            <p className="mt-4 max-w-xs text-xs leading-7 text-stone">
              {footer.description}
            </p>
          )}

          <div className="mt-6 h-px w-10 bg-gold" />
        </div>

        {/* Customer Care */}
        <div className="flex flex-col items-center">
          <h4
            className="
              mb-5 text-[10px] font-bold
              uppercase tracking-[0.18em]
              text-forest
            "
          >
            Customer Care
          </h4>

          <ul className="space-y-3 text-xs">
            {[
              "Shipping & Returns",
              "Store Policy",
              "Frequently Asked Questions",
            ].map((label) => (
              <li key={label}>
                <a
                  href="#products"
                  className="
                    inline-block transition-colors
                    duration-200 hover:text-maroon
                  "
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Links */}
        <div className="flex flex-col items-center">
          <h4
            className="
              mb-5 text-[10px] font-bold
              uppercase tracking-[0.18em]
              text-forest
            "
          >
            Connect With Us
          </h4>

          {socialLinks.length > 0 ? (
            <ul className="flex flex-col items-center gap-3">
              {socialLinks.map((social) => {
                const rawUrl = social.url.trim();

                const href = /^https?:\/\//i.test(rawUrl)
                  ? rawUrl
                  : `https://${rawUrl}`;

                return (
                  <li key={social.id}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        group inline-flex items-center
                        justify-center gap-2
                        text-xs transition-colors
                        duration-200 hover:text-maroon
                      "
                    >
                      <span>{social.platform}</span>

                      <ArrowUpRight
                        aria-hidden="true"
                        className="
                          h-3 w-3 opacity-50
                          transition-all duration-200
                          group-hover:-translate-y-0.5
                          group-hover:translate-x-0.5
                          group-hover:opacity-100
                        "
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-xs italic text-stone">
              Social links coming soon.
            </p>
          )}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-black/10">
        <div
          className="
            mx-auto flex w-full max-w-7xl
            flex-col items-center justify-center
            gap-3 px-5 py-6
            text-center sm:px-8
          "
        >
          <p className="text-[10px] leading-relaxed text-stone">
            {footer.copyright ||
              `© ${new Date().getFullYear()} ${general.storeName || "Store"}. All rights reserved.`}
          </p>

          <p className="text-[10px] tracking-wide text-stone">
            Powered by{" "}
            <span className="font-semibold text-forest">
              QubeGrid
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};
