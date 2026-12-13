"use client";

import { useState } from "react";
import { GeneralSettings } from "./settings/GeneralSettings";
import { HeaderSettings } from "./settings/HeaderSettings";
import { HeroSettings } from "./settings/HeroSettings";
import { FeaturedProductsSettings } from "./settings/FeaturedProductsSettings";
import { FooterSettings } from "./settings/FooterSettings";

const tabs = [
  { id: "general", label: "General" },
  { id: "header", label: "Header" },
  { id: "hero", label: "Hero" },
  { id: "featured", label: "Products" },
  { id: "footer", label: "Footer" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export const EditorTabs = () => {
  const [activeTab, setActiveTab] = useState<TabId>("general");

  return (
    <div className="flex flex-col h-full bg-white border-r border-zinc-200">
      <div className="flex border-b border-zinc-200 overflow-x-auto bg-zinc-50/50">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 whitespace-nowrap px-4 py-3.5 text-xs font-semibold uppercase tracking-wider transition-all duration-200 border-b-2 ${
              activeTab === tab.id
                ? "border-charcoal text-charcoal bg-white shadow-xs"
                : "border-transparent text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100/50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {activeTab === "general" && <GeneralSettings />}
        {activeTab === "header" && <HeaderSettings />}
        {activeTab === "hero" && <HeroSettings />}
        {activeTab === "featured" && <FeaturedProductsSettings />}
        {activeTab === "footer" && <FooterSettings />}
      </div>
    </div>
  );
};
