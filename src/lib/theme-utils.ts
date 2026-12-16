
import type { ThemeConfig } from "../types/theme";
import { defaultTheme } from "../data/defaultTheme";
import type { StorefrontSection, SocialLink } from "../types/theme";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export const getFontFamilyStack = (font: string): string => {
  switch (font) {
    case "classic":
      return "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif";

    case "mono":
      return "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace";

    case "modern":
    default:
      return "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif";
  }
};

const sectionIds: StorefrontSection[] = [
  "announcement",
  "header",
  "hero",
  "featuredProducts",
  "footer",
];

export const isHexColor = (value: unknown): value is string =>
  typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);

export const isValidImageSource = (value: unknown): value is string => {
  if (typeof value !== "string" || !value.trim()) return false;
  if (/^data:image\/(?:[a-z0-9.+-]+);base64,[a-z0-9+/=]+$/i.test(value)) {
    return true;
  }

  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
};

export const getSafeSectionLink = (value: unknown, fallback = "#products"): string => {
  if (typeof value !== "string") return fallback;
  const link = value.trim();
  if (/^https?:\/\//i.test(link)) return link;
  if (["#storefront-top", "#hero", "#products", "#footer"].includes(link)) {
    return link;
  }
  return fallback;
};

export const normalizeSectionOrder = (value: unknown): StorefrontSection[] => {
  const candidate = Array.isArray(value) ? value : [];
  const valid = candidate.filter(
    (section): section is StorefrontSection =>
      typeof section === "string" && sectionIds.includes(section as StorefrontSection)
  );
  const unique = [...new Set(valid)];

  return [
    ...unique,
    ...sectionIds.filter((section) => !unique.includes(section)),
  ];
};

const normalizeString = (value: unknown, fallback: string): string =>
  typeof value === "string" ? value : fallback;

const normalizeBoolean = (value: unknown, fallback: boolean): boolean =>
  typeof value === "boolean" ? value : fallback;

const normalizeSocialLinks = (value: unknown): SocialLink[] => {
  if (!Array.isArray(value)) return structuredClone(defaultTheme.footer.socialLinks);

  return value.flatMap((link, index) => {
    if (!isRecord(link)) return [];

    return [{
      id: normalizeString(link.id, `social-${index + 1}`),
      platform: normalizeString(link.platform, "Link"),
      url: normalizeString(link.url, ""),
    }];
  });
};

export const normalizeTheme = (savedTheme: unknown): ThemeConfig => {
  if (!isRecord(savedTheme)) {
    return structuredClone(defaultTheme);
  }

  const general = isRecord(savedTheme.general)
    ? savedTheme.general
    : {};

  const header = isRecord(savedTheme.header)
    ? savedTheme.header
    : {};

  const hero = isRecord(savedTheme.hero)
    ? savedTheme.hero
    : {};

  const featuredProducts = isRecord(savedTheme.featuredProducts)
    ? savedTheme.featuredProducts
    : {};

  const footer = isRecord(savedTheme.footer)
    ? savedTheme.footer
    : {};

  return {
    general: {
      ...defaultTheme.general,
      storeName: normalizeString(general.storeName, defaultTheme.general.storeName),
      primaryColor: isHexColor(general.primaryColor)
        ? general.primaryColor
        : defaultTheme.general.primaryColor,
      secondaryColor: isHexColor(general.secondaryColor)
        ? general.secondaryColor
        : defaultTheme.general.secondaryColor,
      fontFamily: ["modern", "classic", "mono"].includes(String(general.fontFamily))
        ? (general.fontFamily as ThemeConfig["general"]["fontFamily"])
        : defaultTheme.general.fontFamily,
    },

    header: {
      ...defaultTheme.header,
      logoUrl: normalizeString(header.logoUrl, defaultTheme.header.logoUrl),
      announcementEnabled: normalizeBoolean(
        header.announcementEnabled,
        defaultTheme.header.announcementEnabled
      ),
      menuItems: Array.isArray(header.menuItems)
        ? header.menuItems.filter(
            (item): item is string => typeof item === "string"
          )
        : [...defaultTheme.header.menuItems],
    },

    hero: {
      ...defaultTheme.hero,
      enabled: normalizeBoolean(hero.enabled, defaultTheme.hero.enabled),
      heading: normalizeString(hero.heading, defaultTheme.hero.heading),
      subheading: normalizeString(hero.subheading, defaultTheme.hero.subheading),
      backgroundImage: normalizeString(
        hero.backgroundImage,
        defaultTheme.hero.backgroundImage
      ),
      buttonText: normalizeString(hero.buttonText, defaultTheme.hero.buttonText),
      buttonUrl: normalizeString(hero.buttonUrl, defaultTheme.hero.buttonUrl),
    },

    featuredProducts: {
      ...defaultTheme.featuredProducts,
      enabled: normalizeBoolean(
        featuredProducts.enabled,
        defaultTheme.featuredProducts.enabled
      ),
      heading: normalizeString(
        featuredProducts.heading,
        defaultTheme.featuredProducts.heading
      ),
      productsToDisplay:
        typeof featuredProducts.productsToDisplay === "number" &&
        Number.isFinite(featuredProducts.productsToDisplay)
          ? Math.max(0, Math.floor(featuredProducts.productsToDisplay))
          : defaultTheme.featuredProducts.productsToDisplay,
      selectedProductIds: Array.isArray(featuredProducts.selectedProductIds)
        ? featuredProducts.selectedProductIds.filter(
            (id): id is string => typeof id === "string"
          )
        : [...defaultTheme.featuredProducts.selectedProductIds],
    },

    footer: {
      ...defaultTheme.footer,
      description: normalizeString(footer.description, defaultTheme.footer.description),
      copyright: normalizeString(footer.copyright, defaultTheme.footer.copyright),
      socialLinks: normalizeSocialLinks(footer.socialLinks),
    },
    sectionOrder: normalizeSectionOrder(savedTheme.sectionOrder),
  };
};
