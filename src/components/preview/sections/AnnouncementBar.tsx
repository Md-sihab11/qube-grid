
"use client";

import { useTheme } from "../../../hooks/useTheme";

interface AnnouncementBarProps {
  className?: string;
}

export const AnnouncementBar = ({
  className = "",
}: AnnouncementBarProps) => {
  const { theme } = useTheme();
  const { header } = theme;

  if (!header.announcementEnabled) return null;

  return (
    <div
      role="status"
      id="announcement"
      className={`
        flex min-h-9 items-center justify-center
        border-b border-white/10
        px-4 py-2 text-center
        text-[10px] font-medium uppercase
        tracking-[0.14em]
        transition-colors duration-200
        sm:text-[11px] sm:tracking-[0.18em]
        ${className}
      `}
      style={{
        backgroundColor: "var(--theme-primary, #202820)",
        color: "var(--theme-secondary, #ffffff)",
      }}
    >
      <span className="leading-relaxed">
        Complimentary Express Shipping on Orders Over $150
      </span>
    </div>
  );
};
