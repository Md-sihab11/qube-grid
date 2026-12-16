export type FontFamily = "modern" | "classic" | "mono";

export interface GeneralSettings {
  storeName: string;
  primaryColor: string;
  secondaryColor: string;
  fontFamily: FontFamily;
}

export interface HeaderSettings {
  logoUrl: string;
  menuItems: string[];
  announcementEnabled: boolean;
}

export interface HeroSettings {
  enabled: boolean;
  heading: string;
  subheading: string;
  backgroundImage: string;
  buttonText: string;
  buttonUrl: string;
}

export interface FeaturedProductsSettings {
  enabled: boolean;
  heading: string;
  productsToDisplay: number;
  selectedProductIds: string[];
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
}

export interface FooterSettings {
  description: string;
  socialLinks: SocialLink[];
  copyright: string;
}

export interface ThemeConfig {
  general: GeneralSettings;
  header: HeaderSettings;
  hero: HeroSettings;
  featuredProducts: FeaturedProductsSettings;
  footer: FooterSettings;
   sectionOrder: StorefrontSection[];
}

export type StorefrontSection =
  | "announcement"
  | "header"
  | "hero"
  | "featuredProducts"
  | "footer";
