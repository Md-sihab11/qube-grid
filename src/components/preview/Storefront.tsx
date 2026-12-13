"use client";

import { LivePreview } from "./LivePreview";
import { PreviewToolbar } from "./PreviewToolbar";

export const Storefront = () => {
  return (
    <div className="w-full">
      <PreviewToolbar />

      <LivePreview />
    </div>
  );
};
