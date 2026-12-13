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
      platform: "Instagram",
      url: "https://instagram.com",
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
    <div className="flex flex-col gap-6">
      <div className="bg-white p-4 rounded border border-stone-200 shadow-2xs space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-forest border-b border-stone-100 pb-2">Footer Info</h3>
        <FormField label="Description">
          <Textarea
            value={footer.description}
            onChange={(e) => updateFooter({ description: e.target.value })}
            placeholder="Store description or bio..."
          />
        </FormField>

        <FormField label="Copyright Notice">
          <Input
            value={footer.copyright}
            onChange={(e) => updateFooter({ copyright: e.target.value })}
            placeholder="© 2026 Your Name"
          />
        </FormField>
      </div>

      <div className="bg-white p-4 rounded border border-stone-200 shadow-2xs space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-forest border-b border-stone-100 pb-2">Connect</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-stone-500 font-medium">Social Links</span>
            <button
              onClick={handleAddSocial}
              className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forest hover:text-gold transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Add
            </button>
          </div>

          <div className="space-y-3">
            {footer.socialLinks.length === 0 ? (
              <p className="text-xs text-stone-400 italic text-center py-4 border border-dashed border-stone-200 rounded">
                No links added
              </p>
            ) : (
              footer.socialLinks.map((social) => (
                <div key={social.id} className="flex flex-col gap-2 p-3 border border-stone-100 rounded-sm bg-stone-50">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold uppercase text-stone-400 tracking-tighter">{social.platform || 'Link'}</span>
                    <button
                      onClick={() => handleRemoveSocial(social.id)}
                      className="text-stone-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <Input
                    value={social.platform}
                    onChange={(e) => handleUpdateSocial(social.id, "platform", e.target.value)}
                    placeholder="Platform"
                    className="h-8 text-xs"
                  />
                  <Input
                    value={social.url}
                    onChange={(e) => handleUpdateSocial(social.id, "url", e.target.value)}
                    placeholder="URL"
                    className="h-8 text-xs"
                  />
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
