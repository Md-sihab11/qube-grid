"use client";

import { useTheme } from "../../../hooks/useTheme";
import { FormField, Input } from "../../ui/FormField";
import { Toggle } from "../../ui/Toggle";
import { Plus, Trash2 } from "lucide-react";
import { HeaderSettings as HeaderSettingsType } from "../../../types/theme";

export const HeaderSettings = () => {
  const { theme, dispatch } = useTheme();
  const { header } = theme;

  const updateHeader = (payload: Partial<HeaderSettingsType>) => {
    dispatch({ type: "UPDATE_HEADER", payload });
  };

  const handleAddMenuItem = () => {
    updateHeader({ menuItems: [...header.menuItems, "New Page"] });
  };

  const handleRemoveMenuItem = (index: number) => {
    const newItems = header.menuItems.filter((_, i) => i !== index);
    updateHeader({ menuItems: newItems });
  };

  const handleUpdateMenuItem = (index: number, value: string) => {
    const newItems = [...header.menuItems];
    newItems[index] = value;
    updateHeader({ menuItems: newItems });
  };

  return (
    <div className="flex flex-col gap-2 p-4">
      <FormField label="Logo URL">
        <Input
          value={header.logoUrl}
          onChange={(e) => updateHeader({ logoUrl: e.target.value })}
          placeholder="https://example.com/logo.png"
        />
      </FormField>

      <Toggle
        label="Enable Announcement Bar"
        checked={header.announcementEnabled}
        onChange={(checked) => updateHeader({ announcementEnabled: checked })}
      />

      <div className="py-3 border-t border-zinc-100">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-zinc-900">Navigation Menu</h3>
          <button
            onClick={handleAddMenuItem}
            className="p-1 hover:bg-zinc-100 rounded-md transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
        
        <div className="flex flex-col gap-2">
          {header.menuItems.map((item, index) => (
            <div key={index} className="flex gap-2">
              <Input
                value={item}
                onChange={(e) => handleUpdateMenuItem(index, e.target.value)}
              />
              <button
                onClick={() => handleRemoveMenuItem(index)}
                className="p-2 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
