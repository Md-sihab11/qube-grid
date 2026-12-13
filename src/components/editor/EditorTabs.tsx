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
      <div className="flex border-b border-zinc-200 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 whitespace-nowrap px-3 py-3 text-sm font-medium transition-colors border-b-2 ${
              activeTab === tab.id
                ? "border-zinc-900 text-zinc-900"
                : "border-transparent text-zinc-500 hover:text-zinc-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto">
        {activeTab === "general" && <GeneralSettings />}
        {activeTab === "header" && <HeaderSettings />}
        {activeTab === "hero" && <HeroSettings />}
        {activeTab === "featured" && <FeaturedProductsSettings />}
        {activeTab === "footer" && <FooterSettings />}
      </div>
    </div>
  );
};
