"use client";

import { useRouter, usePathname } from "next/navigation";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { locales } from "@/lib/locales";

interface LanguageSwitcherProps {
  currentLang: string;
  translations: {
    en: string;
    uk: string;
    pl: string;
  };
}

export function LanguageSwitcher({
  currentLang,
  translations,
}: LanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const switchLocale = (newLocale: string) => {
    // Remove the current locale from the pathname
    const pathWithoutLocale = pathname.replace(`/${currentLang}`, "") || "/";
    // Navigate to the new locale
    router.push(`/${newLocale}${pathWithoutLocale}`);
    setIsOpen(false);
  };

  const getLanguageName = (localeCode: string) => {
    switch (localeCode) {
      case "en":
        return translations.en;
      case "uk":
        return translations.uk;
      case "pl":
        return translations.pl;
      default:
        return localeCode;
    }
  };

  const getCurrentFlag = (localeCode: string) => {
    switch (localeCode) {
      case "en":
        return "🇺🇸";
      case "uk":
        return "🇺🇦";
      case "pl":
        return "🇵🇱";
      default:
        return "🌐";
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center space-x-2 px-3 py-2 rounded-lg",
          "bg-white/80 backdrop-blur-sm border border-gray-200",
          "hover:bg-white hover:shadow-md transition-all duration-200",
          "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
        )}
      >
        <span className="text-lg">{getCurrentFlag(currentLang)}</span>
        <span className="text-sm font-medium text-gray-700">
          {getLanguageName(currentLang)}
        </span>
        <ChevronDownIcon
          className={cn(
            "h-4 w-4 text-gray-500 transition-transform duration-200",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />

          {/* Dropdown */}
          <div className="absolute right-0 mt-2 w-24 z-20 bg-white rounded-lg shadow-lg border border-gray-200 py-1">
            {locales.map((localeOption) => (
              <button
                key={localeOption}
                onClick={() => switchLocale(localeOption)}
                className={cn(
                  "w-full flex items-center space-x-3 px-4 py-2 text-left",
                  "hover:bg-gray-50 transition-colors duration-150",
                  currentLang === localeOption &&
                    "bg-primary-50 text-primary-700"
                )}
              >
                <span className="text-lg">{getCurrentFlag(localeOption)}</span>
                <span className="text-sm font-medium">
                  {getLanguageName(localeOption)}
                </span>
                {currentLang === localeOption && (
                  <div className="ml-auto w-2 h-2 bg-primary-600 rounded-full" />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
