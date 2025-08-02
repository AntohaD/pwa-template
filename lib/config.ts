export const config = {
  app: {
    name: process.env.NEXT_PUBLIC_APP_NAME || "Next.js PWA Template",
    description:
      process.env.NEXT_PUBLIC_APP_DESCRIPTION ||
      "A modern Progressive Web App built with Next.js 15, React 19, and Tailwind CSS 4",
    url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
    version: "1.0.0",
  },
  pwa: {
    themeColor: process.env.NEXT_PUBLIC_PWA_THEME_COLOR || "#3b82f6",
    backgroundColor: process.env.NEXT_PUBLIC_PWA_BACKGROUND_COLOR || "#ffffff",
    startUrl: "/",
    display: "standalone" as const,
    orientation: "portrait-primary" as const,
  },
  features: {
    offline: process.env.NEXT_PUBLIC_ENABLE_OFFLINE_MODE !== "false",
    installPrompt:
      process.env.NEXT_PUBLIC_ENABLE_PWA_INSTALL_PROMPT !== "false",
    pushNotifications: false,
    backgroundSync: false,
    analytics: process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true",
    debug: process.env.NEXT_PUBLIC_DEBUG_MODE === "true",
  },
  analytics: {
    googleAnalyticsId: process.env.NEXT_PUBLIC_GA_ID,
    googleTagManagerId: process.env.NEXT_PUBLIC_GTM_ID,
  },
  api: {
    baseUrl: process.env.API_BASE_URL || "",
  },
  cdn: {
    url: process.env.NEXT_PUBLIC_CDN_URL || "",
  },
} as const;

export type AppConfig = typeof config;
