
import type { ThemeConfig } from "../types/theme";

export const defaultTheme: ThemeConfig = {
  general: {
    storeName: "Northstar Goods",
    primaryColor: "#202820",
    secondaryColor: "#FFFFFF",
    fontFamily: "modern",
  },

  header: {
    logoUrl: "",
    menuItems: ["Home", "Shop", "Editorial", "About"],
    announcementEnabled: true,
  },

  hero: {
    enabled: true,
    heading: "The Autumn Collection",
    subheading:
      "Refined wardrobe essentials crafted with meticulous attention to detail.",
    backgroundImage:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8",
    buttonText: "Explore Collection",
    buttonUrl: "#products",
  },

  featuredProducts: {
    enabled: true,
    heading: "Curated Selection",
    productsToDisplay: 10,
    selectedProductIds: [
      "1", "2", "3", "4", "5",
      "6", "7", "8", "9", "10",
    ],
  },

  footer: {
    description:
      "Thoughtfully selected essentials, timeless design, and considered craftsmanship for everyday living.",
    socialLinks: [
      {
        id: "1",
        platform: "Instagram",
        url: "https://instagram.com",
      },
      {
        id: "2",
        platform: "Pinterest",
        url: "https://pinterest.com",
      },
    ],
    copyright: "© 2026 Northstar Goods. All rights reserved.",
  },

  sectionOrder: [
    "announcement",
    "header",
    "hero",
    "featuredProducts",
    "footer",
  ],
};
