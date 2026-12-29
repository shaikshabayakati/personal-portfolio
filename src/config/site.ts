import { USER } from "@/features/portfolio/data/user";
import type { NavItem } from "@/types/nav";

export const SITE_INFO = {
  name: USER.displayName,
  url: process.env.APP_URL || "https://www.shaikshabayakati.online",
  ogImage: USER.ogImage,
  description: USER.bio,
  keywords: USER.keywords,
};

export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#202020",
};

export const MAIN_NAV: NavItem[] = [
  {
    title: "Portfolio",
    href: "/",
  },
  {
    title: "Book a Session",
    href: "/book-a-session",
  },
  {
    title: "Components",
    href: "/components",
  },
  {
    title: "Linktree",
    href: "/linktree",
  },
  {
    title: "GitHub",
    href: "https://github.com/shaikshabayakati/personal-portfolio",
    external: true,
  },
];

export const GITHUB_USERNAME = "shaikshabayakati";
export const SOURCE_CODE_GITHUB_REPO = "shaikshabayakati/personal-portfolio";
export const SOURCE_CODE_GITHUB_URL = "https://github.com/shaikshabayakati/personal-portfolio";

export const UTM_PARAMS = {
  utm_source: "shaiksha.dev",
  utm_medium: "referral",
  utm_campaign: "portfolio",
};
