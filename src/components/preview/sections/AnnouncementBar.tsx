"use client";

import { useTheme } from "../../../hooks/useTheme";

interface AnnouncementBarProps {
  className?: string;
}

export const AnnouncementBar = ({ className }: AnnouncementBarProps) => {
  const { theme } = useTheme();
  const { header } = theme;

  if (!header.announcementEnabled) {
    return null;
  }

  return (
    <div
      className={`bg-zinc-900 text-white py-3 px-4 text-sm ${className}`}
    >
      🚚 Free shipping on orders over $50 - Limited time offer!
    </div>
  );
};
