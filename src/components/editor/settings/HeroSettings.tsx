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
    <div className="flex flex-col gap-2 p-4">
      <Toggle
        label="Enable Hero Section"
        checked={hero.enabled}
        onChange={(checked) => updateHero({ enabled: checked })}
      />

      {hero.enabled && (
        <>
          <FormField label="Heading">
            <Input
              value={hero.heading}
              onChange={(e) => updateHero({ heading: e.target.value })}
            />
          </FormField>

          <FormField label="Subheading">
            <Textarea
              value={hero.subheading}
              onChange={(e) => updateHero({ subheading: e.target.value })}
            />
          </FormField>

          <FormField label="Background Image URL">
            <Input
              value={hero.backgroundImage}
              onChange={(e) => updateHero({ backgroundImage: e.target.value })}
            />
          </FormField>

          <div className="grid grid-cols-2 gap-4">
            <FormField label="Button Text">
              <Input
                value={hero.buttonText}
                onChange={(e) => updateHero({ buttonText: e.target.value })}
              />
            </FormField>

            <FormField label="Button URL">
              <Input
                value={hero.buttonUrl}
                onChange={(e) => updateHero({ buttonUrl: e.target.value })}
              />
            </FormField>
          </div>
        </>
      )}
    </div>
  );
};
