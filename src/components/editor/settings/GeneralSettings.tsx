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
    <div className="flex flex-col gap-6">
      <div className="bg-white p-4 rounded border border-stone-200 shadow-2xs space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-forest border-b border-stone-100 pb-2">Store Identity</h3>
        <FormField label="Store Name">
          <Input
            value={general.storeName}
            onChange={(e) => handleChange("storeName", e.target.value)}
            placeholder="Your Brand Name"
          />
        </FormField>
      </div>

      <div className="bg-white p-4 rounded border border-stone-200 shadow-2xs space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-forest border-b border-stone-100 pb-2">Color Palette</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="Primary Color">
            <div className="flex gap-2 items-center">
              <input
                type="color"
                value={general.primaryColor}
                onChange={(e) => handleChange("primaryColor", e.target.value)}
                className="h-10 w-10 shrink-0 rounded border border-stone-200 cursor-pointer"
              />
              <Input
                value={general.primaryColor}
                onChange={(e) => handleChange("primaryColor", e.target.value)}
                className="font-mono text-xs uppercase"
              />
            </div>
          </FormField>

          <FormField label="Secondary Color">
            <div className="flex gap-2 items-center">
              <input
                type="color"
                value={general.secondaryColor}
                onChange={(e) => handleChange("secondaryColor", e.target.value)}
                className="h-10 w-10 shrink-0 rounded border border-stone-200 cursor-pointer"
              />
              <Input
                value={general.secondaryColor}
                onChange={(e) => handleChange("secondaryColor", e.target.value)}
                className="font-mono text-xs uppercase"
              />
            </div>
          </FormField>
        </div>
      </div>

      <div className="bg-white p-4 rounded border border-stone-200 shadow-2xs space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-forest border-b border-stone-100 pb-2">Typography</h3>
        <FormField label="Font Family">
          <Select
            value={general.fontFamily}
            onChange={(e) => handleChange("fontFamily", e.target.value)}
          >
            <option value="modern">Modern (Sans-serif)</option>
            <option value="classic">Classic (Serif)</option>
            <option value="mono">Mono (Monospace)</option>
          </Select>
        </FormField>
      </div>
    </div>
  );
};
