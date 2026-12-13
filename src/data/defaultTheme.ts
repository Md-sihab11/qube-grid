import { ThemeConfig } from "../types/theme";

export const defaultTheme: ThemeConfig = {
  general: {
    storeName: "Northstar Goods",
    primaryColor: "#000000",
    secondaryColor: "#ffffff",
    fontFamily: "modern",
  },
  header: {
    logoUrl: "",
    menuItems: ["Home", "Shop", "About", "Contact"],
    announcementEnabled: true,
  },
  hero: {
    enabled: true,
    heading: "Discover Quality",
    subheading: "Premium goods for your lifestyle.",
    backgroundImage: "https://images.unsplash.com/photo-1441986300917-64674bd600d8",
    buttonText: "Shop now",
    buttonUrl: "#products",
  },
  featuredProducts: {
    enabled: true,
    heading: "Popular Picks",
    productsToDisplay: 4,
    selectedProductIds: ["1", "2", "3", "4"],
  },
  footer: {
    description: "Northstar Goods provides premium quality items for everyone.",
    socialLinks: [
      { id: "1", platform: "Instagram", url: "#" },
      { id: "2", platform: "Twitter", url: "#" },
    ],
    copyright: "© 2026 Northstar Goods",
  },
};
