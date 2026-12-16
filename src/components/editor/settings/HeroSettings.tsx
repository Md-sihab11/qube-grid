
"use client";
/* eslint-disable @next/next/no-img-element */

import { useRef, useState } from "react";
import { useTheme } from "../../../hooks/useTheme";
import { FormField, Input, Textarea } from "../../ui/FormField";
import { Toggle } from "../../ui/Toggle";
import type { HeroSettings as HeroSettingsType } from "../../../types/theme";
import { ImagePlus, X } from "lucide-react";
import { isValidImageSource } from "../../../lib/theme-utils";

const MAX_IMAGE_SIZE = 1024 * 1024;

export const HeroSettings = () => {
  const { theme, dispatch } = useTheme();
  const { hero } = theme;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imageError, setImageError] = useState("");

  const updateHero = (payload: Partial<HeroSettingsType>) => {
    dispatch({ type: "UPDATE_HERO", payload });
  };

  const handleImageUpload = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setImageError("");

    if (!file.type.startsWith("image/")) {
      setImageError("Please select a valid image file.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setImageError("Image must be smaller than 1 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateHero({ backgroundImage: reader.result });
      }
    };

    reader.onerror = () => {
      setImageError("Unable to read this image.");
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Visibility */}
      <div className="space-y-4 rounded-xl border border-border bg-white p-4 shadow-sm">
        <h3 className="border-b border-border pb-3 text-xs font-bold uppercase tracking-widest text-forest">
          Section Visibility
        </h3>

        <Toggle
          label="Enable Hero Section"
          checked={hero.enabled}
          onChange={(checked) => updateHero({ enabled: checked })}
        />
      </div>

      {hero.enabled && (
        <>
          {/* Hero Content */}
          <div className="space-y-4 rounded-xl border border-border bg-white p-4 shadow-sm">
            <h3 className="border-b border-border pb-3 text-xs font-bold uppercase tracking-widest text-forest">
              Hero Content
            </h3>

            <FormField label="Heading">
              <Input
                value={hero.heading}
                onChange={(e) =>
                  updateHero({ heading: e.target.value })
                }
                placeholder="Headline text"
              />
            </FormField>

            <FormField label="Subheading">
              <Textarea
                value={hero.subheading}
                onChange={(e) =>
                  updateHero({ subheading: e.target.value })
                }
                placeholder="Supporting description..."
              />
            </FormField>

            <FormField label="Background Image URL">
              <Input
                value={
                  hero.backgroundImage.startsWith("data:")
                    ? ""
                    : hero.backgroundImage
                }
                onChange={(e) => {
                  setImageError("");
                  updateHero({ backgroundImage: e.target.value });
                }}
                placeholder="https://images.unsplash.com/..."
              />
            </FormField>

            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-white px-3 text-xs font-semibold text-forest transition-colors hover:bg-surface-secondary"
              >
                <ImagePlus size={15} />
                Upload Image
              </button>

              {hero.backgroundImage && (
                <button
                  type="button"
                  onClick={() =>
                    updateHero({ backgroundImage: "" })
                  }
                  className="inline-flex h-9 items-center gap-1 rounded-lg px-3 text-xs font-medium text-red-600 hover:bg-red-50"
                >
                  <X size={14} />
                  Remove
                </button>
              )}
            </div>

            {imageError && (
              <p role="alert" className="text-xs text-red-600">
                {imageError}
              </p>
            )}

            {isValidImageSource(hero.backgroundImage) && (
              <div className="overflow-hidden rounded-lg border border-border">
                <img
                  src={hero.backgroundImage}
                  alt="Hero background preview"
                  className="h-36 w-full object-cover"
                />
              </div>
            )}

            {hero.backgroundImage && !isValidImageSource(hero.backgroundImage) && (
              <p role="alert" className="text-xs text-red-600">
                This image URL is not valid. Use an HTTP(S) URL or upload an image.
              </p>
            )}

            <p className="text-[11px] text-stone">
              Upload an image or paste an image URL. Maximum upload size: 1 MB.
            </p>
          </div>

          {/* CTA */}
          <div className="space-y-4 rounded-xl border border-border bg-white p-4 shadow-sm">
            <h3 className="border-b border-border pb-3 text-xs font-bold uppercase tracking-widest text-forest">
              Call To Action
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Button Text">
                <Input
                  value={hero.buttonText}
                  onChange={(e) =>
                    updateHero({ buttonText: e.target.value })
                  }
                  placeholder="Shop Now"
                />
              </FormField>

              <FormField label="Button URL">
                <Input
                  value={hero.buttonUrl}
                  onChange={(e) =>
                    updateHero({ buttonUrl: e.target.value })
                  }
                  placeholder="#products"
                />
              </FormField>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
