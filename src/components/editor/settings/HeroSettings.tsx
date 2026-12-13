"use client";

import { useTheme } from "../../../hooks/useTheme";
import { FormField, Input, Textarea } from "../../ui/FormField";
import { Toggle } from "../../ui/Toggle";
import { HeroSettings as HeroSettingsType } from "../../../types/theme";

export const HeroSettings = () => {
  const { theme, dispatch } = useTheme();
  const { hero } = theme;

  const updateHero = (payload: Partial<HeroSettingsType>) => {
    dispatch({ type: "UPDATE_HERO", payload });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-white p-4 rounded border border-stone-200 shadow-2xs space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-forest border-b border-stone-100 pb-2">Section Visibility</h3>
        <Toggle
          label="Enable Hero Section"
          checked={hero.enabled}
          onChange={(checked) => updateHero({ enabled: checked })}
        />
      </div>

      {hero.enabled && (
        <div className="bg-white p-4 rounded border border-stone-200 shadow-2xs space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-forest border-b border-stone-100 pb-2">Hero Content</h3>
          <FormField label="Heading">
            <Input
              value={hero.heading}
              onChange={(e) => updateHero({ heading: e.target.value })}
              placeholder="Headline text"
            />
          </FormField>

          <FormField label="Subheading">
            <Textarea
              value={hero.subheading}
              onChange={(e) => updateHero({ subheading: e.target.value })}
              placeholder="Supporting description..."
            />
          </FormField>

          <FormField label="Background Image URL">
            <Input
              value={hero.backgroundImage}
              onChange={(e) => updateHero({ backgroundImage: e.target.value })}
              placeholder="https://images.unsplash.com/..."
            />
          </FormField>

          <div className="grid grid-cols-2 gap-4">
            <FormField label="Button Text">
              <Input
                value={hero.buttonText}
                onChange={(e) => updateHero({ buttonText: e.target.value })}
                placeholder="Shop Now"
              />
            </FormField>

            <FormField label="Button URL">
              <Input
                value={hero.buttonUrl}
                onChange={(e) => updateHero({ buttonUrl: e.target.value })}
                placeholder="#products"
              />
            </FormField>
          </div>
        </div>
      )}
    </div>
  );
};
