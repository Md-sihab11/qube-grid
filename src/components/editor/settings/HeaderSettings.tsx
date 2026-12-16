
"use client";
/* eslint-disable @next/next/no-img-element */

import { useRef, useState } from "react";
import { useTheme } from "../../../hooks/useTheme";
import { FormField, Input } from "../../ui/FormField";
import { Toggle } from "../../ui/Toggle";
import { Button } from "../../ui/Button";
import {
  Plus,
  Trash2,
  ImagePlus,
  X,
} from "lucide-react";
import type { HeaderSettings as HeaderSettingsType } from "../../../types/theme";
import { isValidImageSource } from "../../../lib/theme-utils";

const MAX_IMAGE_SIZE = 1024 * 1024;

export const HeaderSettings = () => {
  const { theme, dispatch } = useTheme();
  const { header } = theme;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imageError, setImageError] = useState("");

  const updateHeader = (payload: Partial<HeaderSettingsType>) => {
    dispatch({ type: "UPDATE_HEADER", payload });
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
        updateHeader({ logoUrl: reader.result });
      }
    };

    reader.onerror = () => {
      setImageError("Unable to read this image.");
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const handleAddMenuItem = () => {
    updateHeader({
      menuItems: [...header.menuItems, "New Link"],
    });
  };

  const handleRemoveMenuItem = (index: number) => {
    updateHeader({
      menuItems: header.menuItems.filter((_, i) => i !== index),
    });
  };

  const handleUpdateMenuItem = (index: number, value: string) => {
    const newItems = [...header.menuItems];
    newItems[index] = value;
    updateHeader({ menuItems: newItems });
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Branding */}
      <div className="space-y-4 rounded-xl border border-border bg-white p-4 shadow-sm">
        <h3 className="border-b border-border pb-3 text-xs font-bold uppercase tracking-widest text-forest">
          Header Branding
        </h3>

        <FormField label="Logo Image URL">
          <Input
            value={header.logoUrl.startsWith("data:") ? "" : header.logoUrl}
            onChange={(e) => {
              setImageError("");
              updateHeader({ logoUrl: e.target.value });
            }}
            placeholder="https://example.com/logo.png"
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

          <Button
            variant="secondary"
            onClick={() => fileInputRef.current?.click()}
          >
            <ImagePlus size={15} />
            Upload Logo
          </Button>

          {header.logoUrl && (
            <button
              type="button"
              onClick={() => updateHeader({ logoUrl: "" })}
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

        {isValidImageSource(header.logoUrl) && (
          <div className="flex min-h-24 items-center justify-center rounded-lg border border-dashed border-border bg-surface-secondary p-4">
            <img
              src={header.logoUrl}
              alt="Store logo preview"
              className="max-h-16 max-w-full object-contain"
            />
          </div>
        )}

        <p className="text-[11px] text-stone">
          Upload a logo or paste an image URL. Maximum upload size: 1 MB.
        </p>
      </div>

      {/* Navigation */}
      <div className="space-y-4 rounded-xl border border-border bg-white p-4 shadow-sm">
        <h3 className="border-b border-border pb-3 text-xs font-bold uppercase tracking-widest text-forest">
          Navigation Menu
        </h3>

        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-stone">
            Menu Items ({header.menuItems.length})
          </span>

          <Button variant="primary" onClick={handleAddMenuItem}>
            <Plus size={14} />
            Add Link
          </Button>
        </div>

        <div className="space-y-2">
          {header.menuItems.map((item, index) => (
            <div key={index} className="flex gap-2">
              <Input
                value={item}
                onChange={(e) =>
                  handleUpdateMenuItem(index, e.target.value)
                }
                placeholder={`Link ${index + 1}`}
              />

              <Button
                variant="icon"
                onClick={() => handleRemoveMenuItem(index)}
                disabled={header.menuItems.length <= 1}
                aria-label={`Remove ${item || "menu item"}`}
              >
                <Trash2 size={16} />
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Announcement */}
      <div className="space-y-4 rounded-xl border border-border bg-white p-4 shadow-sm">
        <h3 className="border-b border-border pb-3 text-xs font-bold uppercase tracking-widest text-forest">
          Announcement Bar
        </h3>

        <Toggle
          label="Enable Announcement Bar"
          checked={header.announcementEnabled}
          onChange={(checked) =>
            updateHeader({ announcementEnabled: checked })
          }
        />
      </div>
    </div>
  );
};
