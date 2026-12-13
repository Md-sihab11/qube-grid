"use client";

import { useTheme } from "../../../hooks/useTheme";
import { FormField, Input, Textarea } from "../../ui/FormField";
import { Plus, Trash2 } from "lucide-react";
import { SocialLink, FooterSettings as FooterSettingsType } from "../../../types/theme";

export const FooterSettings = () => {
  const { theme, dispatch } = useTheme();
  const { footer } = theme;

  const updateFooter = (payload: Partial<FooterSettingsType>) => {
    dispatch({ type: "UPDATE_FOOTER", payload });
  };

  const handleAddSocial = () => {
    const newSocial: SocialLink = {
      id: Date.now().toString(),
      platform: "Twitter",
      url: "https://twitter.com",
    };
    updateFooter({ socialLinks: [...footer.socialLinks, newSocial] });
  };

  const handleRemoveSocial = (id: string) => {
    updateFooter({
      socialLinks: footer.socialLinks.filter((s) => s.id !== id),
    });
  };

  const handleUpdateSocial = (id: string, key: keyof SocialLink, value: string) => {
    const updated = footer.socialLinks.map((s) =>
      s.id === id ? { ...s, [key]: value } : s
    );
    updateFooter({ socialLinks: updated });
  };

  return (
    <div className="flex flex-col gap-2 p-4">
      <FormField label="Footer Description">
        <Textarea
          value={footer.description}
          onChange={(e) => updateFooter({ description: e.target.value })}
        />
      </FormField>

      <FormField label="Copyright Text">
        <Input
          value={footer.copyright}
          onChange={(e) => updateFooter({ copyright: e.target.value })}
        />
      </FormField>

      <div className="py-3 border-t border-zinc-100">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-zinc-900">Social Links</h3>
          <button
            onClick={handleAddSocial}
            className="p-1 hover:bg-zinc-100 rounded-md transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-col gap-3">
          {footer.socialLinks.map((social) => (
            <div key={social.id} className="flex gap-2 items-start border p-2 rounded-md bg-zinc-50">
              <div className="flex-1 flex flex-col gap-2">
                <Input
                  value={social.platform}
                  onChange={(e) => handleUpdateSocial(social.id, "platform", e.target.value)}
                  placeholder="Platform"
                />
                <Input
                  value={social.url}
                  onChange={(e) => handleUpdateSocial(social.id, "url", e.target.value)}
                  placeholder="URL"
                />
              </div>
              <button
                onClick={() => handleRemoveSocial(social.id)}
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
