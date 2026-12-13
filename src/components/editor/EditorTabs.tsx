"use client";

import { useState } from "react";
import { GeneralSettings } from "./settings/GeneralSettings";
import { HeaderSettings } from "./settings/HeaderSettings";
import { HeroSettings } from "./settings/HeroSettings";
import { FeaturedProductsSettings } from "./settings/FeaturedProductsSettings";
import { FooterSettings } from "./settings/FooterSettings";
import { LayoutGrid, Type, Image as ImageIcon, ShoppingBag, Settings } from "lucide-react";

const tabs = [
  { id: "general", label: "General", icon: Settings },
  { id: "header", label: "Header", icon: LayoutGrid },
  { id: "hero", label: "Hero", icon: ImageIcon },
  { id: "featured", label: "Products", icon: ShoppingBag },
  { id: "footer", label: "Footer", icon: Type },
] as const;

type TabId = (typeof tabs)[number]["id"];

export const EditorTabs = () => {
  const [activeTab, setActiveTab] = useState<TabId>("general");

  return (
    <div className="flex flex-col h-full bg-white border-r border-stone-200">
      {/* Sidebar Navigation */}
      <div className="flex flex-col gap-1 p-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-4 py-3 text-xs font-semibold uppercase tracking-wider rounded-md transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-ivory text-forest shadow-sm"
                  : "text-stone-500 hover:text-forest hover:bg-stone-50"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="flex-1 overflow-y-auto p-4 border-t border-stone-100 bg-ivory/30">
        {activeTab === "general" && <GeneralSettings />}
        {activeTab === "header" && <HeaderSettings />}
        {activeTab === "hero" && <HeroSettings />}
        {activeTab === "featured" && <FeaturedProductsSettings />}
        {activeTab === "footer" && <FooterSettings />}
      </div>
    </div>
  );
};
