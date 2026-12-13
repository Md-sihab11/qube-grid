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
      platform: "Social Media",
      url: "https://your-social.com",
    };
    updateFooter({ socialLinks: [...footer.socialLinks, newSocial] });
  };

  const handleRemoveSocial = (id: string) => {
    const links = footer.socialLinks.filter((s) => s.id !== id);
    updateFooter({ socialLinks: links });
  };

  const handleUpdateSocial = (id: string, key: keyof SocialLink, value: string) => {
    const updated = footer.socialLinks.map((s) =>
      s.id === id ? { ...s, [key]: value } : s
    );
    updateFooter({ socialLinks: updated });
  };

  return (
    <div className="flex flex-col gap-6 p-4">
      <FormField label="Footer Description">
        <Textarea
          value={footer.description}
          onChange={(e) => updateFooter({ description: e.target.value })}
          placeholder="Tell visitors about your brand, mission, or policies"
          rows={2}
          className="min-h-[80px]"
        />
      </FormField>

      <FormField label="Copyright Text">
        <Input
          value={footer.copyright}
          onChange={(e) => updateFooter({ copyright: e.target.value })}
          placeholder="© 2026 Your Company Name"
        />
      </FormField>

      <FormField label="Social Links">
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-semibold text-zinc-600">Connect with us</label>
          <button
            onClick={handleAddSocial}
            className="flex items-center gap-2 text-xs font-medium text-charcoal hover:text-gold px-3 py-1.5 rounded-md hover:bg-zinc-100 transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Link
          </button>
        </div>

        <div className="space-y-3">
          {footer.socialLinks.length === 0 ? (
            <p className="text-sm text-zinc-400 italic text-center py-4 border border-dashed border-zinc-200 rounded-md">
              No social links yet
            </p>
          ) : (
            footer.socialLinks.map((social) => (
              <div
                key={social.id}
                className="flex gap-3 p-3 border border-zinc-200 rounded-md bg-zinc-50 hover:border-charcoal transition-colors"
              >
                <div className="flex-1 flex flex-col gap-2">
                  <Input
                    value={social.platform}
                    onChange={(e) => handleUpdateSocial(social.id, "platform", e.target.value)}
                    placeholder="Platform name (e.g., Instagram)"
                  />
                  <Input
                    value={social.url}
                    onChange={(e) => handleUpdateSocial(social.id, "url", e.target.value)}
                    placeholder="https://social-platform.com/your-profile"
                  />
                </div>
                <button
                  onClick={() => handleRemoveSocial(social.id)}
                  className="self-start p-2 text-zinc-400 hover:text-charcoal hover:bg-red-50 transition-all rounded-md"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </FormField>
    </div>
  );
};
