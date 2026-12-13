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
    updateHeader({ menuItems: [...header.menuItems, "New Link"] });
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
    <div className="flex flex-col gap-6">
      <div className="bg-white p-4 rounded border border-stone-200 shadow-2xs space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-forest border-b border-stone-100 pb-2">Header Branding</h3>
        <FormField label="Logo Image URL">
          <Input
            value={header.logoUrl}
            onChange={(e) => updateHeader({ logoUrl: e.target.value })}
            placeholder="https://example.com/logo.png"
          />
        </FormField>
      </div>

      <div className="bg-white p-4 rounded border border-stone-200 shadow-2xs space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-forest border-b border-stone-100 pb-2">Navigation Menu</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-stone-500 font-medium">Menu Items ({header.menuItems.length})</span>
            <button
              onClick={handleAddMenuItem}
              className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forest hover:text-gold transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Link
            </button>
          </div>

          <div className="space-y-2">
            {header.menuItems.map((item, index) => (
              <div key={index} className="flex gap-2">
                <Input
                  value={item}
                  onChange={(e) => handleUpdateMenuItem(index, e.target.value)}
                  placeholder={`Link ${index + 1}`}
                />
                <button
                  onClick={() => header.menuItems.length > 1 && handleRemoveMenuItem(index)}
                  disabled={header.menuItems.length <= 1}
                  className="p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded transition-all disabled:opacity-30"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white p-4 rounded border border-stone-200 shadow-2xs space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-forest border-b border-stone-100 pb-2">Announcement Bar</h3>
        <Toggle
          label="Enable Announcement Bar"
          checked={header.announcementEnabled}
          onChange={(checked) => updateHeader({ announcementEnabled: checked })}
        />
      </div>
    </div>
  );
};
