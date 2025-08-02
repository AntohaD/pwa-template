import "server-only";
import { locales, type Locale } from "@/lib/locales";

const dictionaries = {
  en: () => import("./dictionaries/en.json").then((module) => module.default),
  uk: () => import("./dictionaries/uk.json").then((module) => module.default),
  pl: () => import("./dictionaries/pl.json").then((module) => module.default),
} as const;

export { locales, type Locale };

export const getDictionary = async (locale: Locale) =>
  dictionaries[locale]?.() ?? dictionaries.en();
