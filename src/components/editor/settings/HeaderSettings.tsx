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
    if (value.trim()) {
      newItems[index] = value;
    }
    updateHeader({ menuItems: newItems });
  };

  return (
    <div className="flex flex-col gap-6 p-4">
      <FormField label="Logo URL">
        <Input
          value={header.logoUrl}
          onChange={(e) => updateHeader({ logoUrl: e.target.value })}
          placeholder="https://your-brand.com/logo.png"
        />
      </FormField>

      <FormField label="Navigation">
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-semibold text-zinc-600">Menu Items</label>
          <button
            onClick={handleAddMenuItem}
            className="flex items-center gap-2 text-xs font-medium text-charcoal hover:text-gold px-3 py-1.5 rounded-md hover:bg-zinc-100 transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Item
          </button>
        </div>

        <div className="flex flex-col gap-2">
          {header.menuItems.length === 0 ? (
            <p className="text-sm text-zinc-400 italic text-center py-4 border border-dashed border-zinc-200 rounded-md">
              No navigation items yet
            </p>
          ) : (
            header.menuItems.map((item, index) => (
              <div key={index} className="flex gap-2">
                <Input
                  value={item}
                  onChange={(e) => handleUpdateMenuItem(index, e.target.value)}
                  placeholder={`Menu item ${index + 1}`}
                  className="flex-1"
                />
                <button
                  onClick={() => header.menuItems.length > 1 && handleRemoveMenuItem(index)}
                  disabled={header.menuItems.length <= 1}
                  className="p-2 text-zinc-400 hover:text-charcoal hover:bg-red-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all rounded-md"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </FormField>

      <FormField label="Page Behavior">
        <Toggle
          label="Show Announcement Bar"
          checked={header.announcementEnabled}
          onChange={(checked) => updateHeader({ announcementEnabled: checked })}
        />
      </FormField>
    </div>
  );
};
