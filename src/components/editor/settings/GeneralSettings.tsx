"use client";

import { useTheme } from "../../../hooks/useTheme";
import { FormField, Input, Select } from "../../ui/FormField";

export const GeneralSettings = () => {
  const { theme, dispatch } = useTheme();
  const { general } = theme;

  const handleChange = (key: string, value: string) => {
    dispatch({
      type: "UPDATE_GENERAL",
      payload: { [key]: value },
    });
  };

  return (
    <div className="flex flex-col gap-6 p-4">
      <FormField label="Store Name">
        <Input
          value={general.storeName}
          onChange={(e) => handleChange("storeName", e.target.value)}
          placeholder="Your Brand Name"
          className="text-base"
        />
      </FormField>

      <div className="grid sm:grid-cols-2 gap-x-6 gap-y-6">
        <FormField label="Primary Color">
          <div className="flex gap-3 items-center">
            <input
              type="color"
              value={general.primaryColor}
              onChange={(e) => handleChange("primaryColor", e.target.value)}
              className="h-11 w-11 rounded border border-zinc-200 cursor-pointer cursor-grab hover:cursor-grabbing transition-transform hover:scale-105"
              aria-label="Select primary color"
            />
            <div className="flex-1">
              <Input
                value={general.primaryColor}
                onChange={(e) => handleChange("primaryColor", e.target.value)}
                className="font-mono text-xs h-11 w-full"
                placeholder="#000000"
              />
            </div>
          </div>
        </FormField>

        <FormField label="Secondary Color">
          <div className="flex gap-3 items-center">
            <input
              type="color"
              value={general.secondaryColor}
              onChange={(e) => handleChange("secondaryColor", e.target.value)}
              className="h-11 w-11 rounded border border-zinc-200 cursor-pointer cursor-grab hover:cursor-grabbing transition-transform hover:scale-105"
              aria-label="Select secondary color"
            />
            <div className="flex-1">
              <Input
                value={general.secondaryColor}
                onChange={(e) => handleChange("secondaryColor", e.target.value)}
                className="font-mono text-xs h-11 w-full"
                placeholder="#FFFFFF"
              />
            </div>
          </div>
        </FormField>
      </div>

      <FormField label="Typography Style">
        <Select
          value={general.fontFamily}
          onChange={(e) => handleChange("fontFamily", e.target.value)}
        >
          <option value="modern">Modern — Clean sans-serif for a contemporary feel</option>
          <option value="classic">Classic — Trustworthy serif for a traditional brand</option>
          <option value="mono">Mono — Technical and precise monospace style</option>
        </Select>
      </FormField>
    </div>
  );
};
