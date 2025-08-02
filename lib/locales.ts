// Shared locale configuration that can be used in both client and server components
export const locales = ["en", "uk", "pl"] as const;
export type Locale = (typeof locales)[number];
