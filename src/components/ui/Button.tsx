import React from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "icon";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Primary (Champagne Gold), Secondary (Deep Maroon), Ghost (neutral) or Icon. */
  variant?: ButtonVariant;
}

/**
 * Shared action-button system for the QubeGrid admin/editor interface.
 *
 * All variants share the same height, padding, radius and typography so the
 * editor stays visually consistent. Storefront preview styling is untouched.
 */
const BASE =
  "inline-flex shrink-0 items-center justify-center rounded-md font-bold uppercase tracking-wider transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/25 focus-visible:ring-offset-1 focus-visible:ring-offset-white disabled:cursor-not-allowed";

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "h-9 gap-1.5 px-4 text-xs bg-champagne text-champagne-ink hover:bg-champagne-hover active:bg-champagne-hover disabled:bg-btn-disabled disabled:text-btn-disabled-ink",
  secondary:
    "h-9 gap-1.5 px-4 text-xs bg-maroon text-white hover:bg-maroon-hover active:bg-maroon-hover disabled:bg-btn-disabled disabled:text-btn-disabled-ink",
  ghost:
    "h-9 gap-1.5 px-4 text-xs text-stone-600 hover:bg-stone-100 hover:text-forest disabled:text-btn-disabled-ink disabled:hover:bg-transparent",
  icon:
    "h-9 w-9 text-stone-500 hover:bg-maroon/10 hover:text-maroon disabled:bg-btn-disabled disabled:text-btn-disabled-ink",
};

export const Button = ({ variant = "primary", className = "", ...props }: ButtonProps) => (
  <button type="button" {...props} className={`${BASE} ${VARIANTS[variant]} ${className}`.trim()} />
);
