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
    <div className="flex flex-col gap-6 p-4">
      <FormField label="Page Visibility">
        <Toggle
          label="Enable Hero Section"
          checked={hero.enabled}
          onChange={(checked) => updateHero({ enabled: checked })}
        />
      </FormField>

      {hero.enabled && (
        <>
          <FormField label="Main Heading">
            <Input
              value={hero.heading}
              onChange={(e) => updateHero({ heading: e.target.value })}
              placeholder="What your store is all about"
              className="text-lg font-semibold"
            />
          </FormField>

          <FormField label="Description">
            <Textarea
              value={hero.subheading}
              onChange={(e) => updateHero({ subheading: e.target.value })}
              placeholder="A brief, compelling description of your products and brand values"
              rows={2}
            />
          </FormField>

          <FormField label="Background Image">
            <Input
              value={hero.backgroundImage}
              onChange={(e) => updateHero({ backgroundImage: e.target.value })}
              placeholder="https://images.unsplash.com/photo-1441986300917-64674bd600d8"
            />
          </FormField>

          <div className="grid sm:grid-cols-2 gap-6">
            <FormField label="Call to Action">
              <Input
                value={hero.buttonText}
                onChange={(e) => updateHero({ buttonText: e.target.value })}
                placeholder="Shop Now"
              />
            </FormField>

            <FormField label="Destination URL">
              <Input
                value={hero.buttonUrl}
                onChange={(e) => updateHero({ buttonUrl: e.target.value })}
                placeholder="#products"
              />
            </FormField>
          </div>
        </>
      )}
    </div>
  );
};
