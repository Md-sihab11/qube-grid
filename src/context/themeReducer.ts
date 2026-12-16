
import type {
  ThemeConfig,
  GeneralSettings,
  HeaderSettings,
  HeroSettings,
  FeaturedProductsSettings,
  FooterSettings,
  StorefrontSection,
} from "../types/theme";

import { defaultTheme } from "../data/defaultTheme";
import { normalizeSectionOrder } from "../lib/theme-utils";

export type ThemeAction =
  | { type: "UPDATE_GENERAL"; payload: Partial<GeneralSettings> }
  | { type: "UPDATE_HEADER"; payload: Partial<HeaderSettings> }
  | { type: "UPDATE_HERO"; payload: Partial<HeroSettings> }
  | {
      type: "UPDATE_FEATURED_PRODUCTS";
      payload: Partial<FeaturedProductsSettings>;
    }
  | { type: "UPDATE_FOOTER"; payload: Partial<FooterSettings> }
  | {
      type: "UPDATE_SECTION_ORDER";
      payload: StorefrontSection[];
    }
  | { type: "RESET_THEME" };

export const themeReducer = (
  state: ThemeConfig,
  action: ThemeAction
): ThemeConfig => {
  switch (action.type) {
    case "UPDATE_GENERAL":
      return {
        ...state,
        general: { ...state.general, ...action.payload },
      };

    case "UPDATE_HEADER":
      return {
        ...state,
        header: { ...state.header, ...action.payload },
      };

    case "UPDATE_HERO":
      return {
        ...state,
        hero: { ...state.hero, ...action.payload },
      };

    case "UPDATE_FEATURED_PRODUCTS":
      return {
        ...state,
        featuredProducts: {
          ...state.featuredProducts,
          ...action.payload,
        },
      };

    case "UPDATE_FOOTER":
      return {
        ...state,
        footer: { ...state.footer, ...action.payload },
      };

    case "UPDATE_SECTION_ORDER":
      return {
        ...state,
        sectionOrder: normalizeSectionOrder(action.payload),
      };

    case "RESET_THEME":
      return structuredClone(defaultTheme);

    default:
      return state;
  }
};
