"use client";

import { useTheme } from "../../../hooks/useTheme";

interface AnnouncementBarProps {
  className?: string;
}

export const AnnouncementBar = ({ className = "" }: AnnouncementBarProps) => {
  const { theme } = useTheme();
  const { header } = theme;

  if (!header.announcementEnabled) {
    return null;
  }

  return (
    <div
      className={`py-2 px-4 text-center text-xs tracking-widest uppercase transition-colors duration-200 border-b border-black/5 ${className}`}
      style={{
        backgroundColor: "var(--theme-primary, #000000)",
        color: "var(--theme-secondary, #ffffff)",
      }}
    >
      Complimentary Express Shipping on Orders Over $150
    </div>
  );
};
