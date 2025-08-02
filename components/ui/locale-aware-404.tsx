"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { HomeIcon } from "@heroicons/react/24/outline";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { OfflineStatus } from "@/components/pwa/offline-status";
import { type Locale, locales } from "@/lib/locales";
import Link from "next/link";

interface NotFoundTranslations {
  en: any;
  uk: any;
  pl: any;
}

interface LocaleAware404Props {
  translations: NotFoundTranslations;
}

export function LocaleAware404({ translations }: LocaleAware404Props) {
  const pathname = usePathname();
  const [currentLang, setCurrentLang] = useState<Locale>("en");

  useEffect(() => {
    // Extract locale from pathname
    const match = pathname.match(/^\/([a-z]{2})(\/|$)/);
    if (match) {
      const locale = match[1] as Locale;
      if (locales.includes(locale)) {
        setCurrentLang(locale);
      }
    }
  }, [pathname]);

  const dict = translations[currentLang];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Language Switcher */}
      <div className="fixed top-4 right-4 z-50">
        <LanguageSwitcher
          currentLang={currentLang}
          translations={dict.languages}
        />
      </div>

      {/* Offline Status */}
      <OfflineStatus translations={dict.pwa.offline} />

      {/* 404 Content */}
      <div className="flex min-h-screen items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          {/* Error Icon */}
          <div className="mb-8">
            {/* 404 Number */}
            <div className="mb-4">
              <h1 className="text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500 sm:text-9xl">
                {dict.notFound.subtitle}
              </h1>
            </div>

            {/* Error Title */}
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
              {dict.notFound.title}
            </h2>

            {/* Error Description */}
            <p className="mt-6 text-lg text-gray-600 max-w-prose mx-auto">
              {dict.notFound.description}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="mb-12">
            <Link href={`/${currentLang}`}>
              <Button
                size="lg"
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white"
              >
                <HomeIcon className="mr-2 h-5 w-5" />
                {dict.notFound.goHome}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
