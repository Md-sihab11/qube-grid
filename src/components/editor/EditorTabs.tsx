
"use client";

import { useState } from "react";

import { GeneralSettings } from "./settings/GeneralSettings";
import { HeaderSettings } from "./settings/HeaderSettings";
import { HeroSettings } from "./settings/HeroSettings";
import { FeaturedProductsSettings } from "./settings/FeaturedProductsSettings";
import { FooterSettings } from "./settings/FooterSettings";
import { SectionOrderPanel } from "./SectionOrderPanel";

import {
  LayoutGrid,
  Image as ImageIcon,
  ShoppingBag,
  Settings,
  Type,
  ChevronRight,
  ArrowUpDown,
} from "lucide-react";

const tabs = [
  {
    id: "general",
    label: "General",
    description: "Store identity",
    icon: Settings,
  },
  {
    id: "header",
    label: "Header",
    description: "Navigation & branding",
    icon: LayoutGrid,
  },
  {
    id: "hero",
    label: "Hero section",
    description: "Main storefront banner",
    icon: ImageIcon,
  },
  {
    id: "featured",
    label: "Products",
    description: "Featured collection",
    icon: ShoppingBag,
  },
  {
    id: "footer",
    label: "Footer",
    description: "Links & information",
    icon: Type,
  },
  {
    id: "section-order",
    label: "Section order",
    description: "Rearrange storefront",
    icon: ArrowUpDown,
  },
] as const;

type TabId = (typeof tabs)[number]["id"];

interface EditorTabsProps {
  onNavigate?: () => void;
}

export const EditorTabs = ({ onNavigate }: EditorTabsProps) => {
  const [activeTab, setActiveTab] = useState<TabId>("general");

  const handleSelectTab = (id: TabId) => {
    setActiveTab(id);
    onNavigate?.();
  };

  const renderSettings = () => {
    switch (activeTab) {
      case "general":
        return <GeneralSettings />;

      case "header":
        return <HeaderSettings />;

      case "hero":
        return <HeroSettings />;

      case "featured":
        return <FeaturedProductsSettings />;

      case "footer":
        return <FooterSettings />;

      case "section-order":
        return <SectionOrderPanel />;

      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col border-r border-border bg-white">
      {/* Navigation heading */}
      <div className="shrink-0 px-5 pb-3 pt-5">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-stone">
          Customize
        </p>

        <h2 className="mt-1 text-base font-semibold tracking-tight text-forest">
          Theme settings
        </h2>

        <p className="mt-1 text-xs text-stone">
          Make your storefront yours.
        </p>
      </div>

      {/* Navigation */}
      <nav
        aria-label="Theme customization sections"
        className="shrink-0 space-y-1 px-3 pb-4"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelectTab(tab.id)}
              aria-pressed={isActive}
              className={`group flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-all duration-200 ${
                isActive
                  ? "border-maroon/10 bg-maroon/[0.045] text-maroon"
                  : "border-transparent text-stone hover:border-border hover:bg-surface-secondary hover:text-forest"
              }`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                  isActive
                    ? "bg-maroon text-white shadow-sm"
                    : "bg-surface-secondary text-stone group-hover:text-forest"
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold">
                  {tab.label}
                </span>

                <span
                  className={`mt-0.5 block truncate text-[10px] ${
                    isActive ? "text-maroon/70" : "text-stone"
                  }`}
                >
                  {tab.description}
                </span>
              </span>

              <ChevronRight
                className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                  isActive
                    ? "translate-x-0 opacity-100"
                    : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Active settings panel */}
      <div
        aria-label={`${tabs.find((tab) => tab.id === activeTab)?.label} settings`}
        className="min-h-0 flex-1 overflow-y-auto border-t border-border bg-background/60 p-4 sm:p-5"
      >
        <div className="mx-auto w-full max-w-md">
          {renderSettings()}
        </div>
      </div>
    </div>
  );
};
