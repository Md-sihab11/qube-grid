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
    <div className="flex flex-col gap-2 p-4">
      <FormField label="Store Name">
        <Input
          value={general.storeName}
          onChange={(e) => handleChange("storeName", e.target.value)}
          placeholder="My Awesome Store"
        />
      </FormField>

      <div className="grid grid-cols-2 gap-4">
        <FormField label="Primary Color">
          <div className="flex gap-2 items-center">
            <input
              type="color"
              value={general.primaryColor}
              onChange={(e) => handleChange("primaryColor", e.target.value)}
              className="h-9 w-9 rounded border border-zinc-200 cursor-pointer"
            />
            <Input
              value={general.primaryColor}
              onChange={(e) => handleChange("primaryColor", e.target.value)}
              className="font-mono text-xs"
            />
          </div>
        </FormField>

        <FormField label="Secondary Color">
          <div className="flex gap-2 items-center">
            <input
              type="color"
              value={general.secondaryColor}
              onChange={(e) => handleChange("secondaryColor", e.target.value)}
              className="h-9 w-9 rounded border border-zinc-200 cursor-pointer"
            />
            <Input
              value={general.secondaryColor}
              onChange={(e) => handleChange("secondaryColor", e.target.value)}
              className="font-mono text-xs"
            />
          </div>
        </FormField>
      </div>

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
  );
};
