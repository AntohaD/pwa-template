import { getDictionary } from "../dictionaries";
import { LocaleAware404 } from "@/components/ui/locale-aware-404";
import { ClientOnly } from "@/components/ui/client-only";

/**
 * Custom 404 Not Found Page for any route within [lang] segments
 */

export default async function NotFoundPage() {
  // Load all translations for client-side locale switching
  const enDict = await getDictionary("en");
  const ukDict = await getDictionary("uk");
  const plDict = await getDictionary("pl");

  const translations = {
    en: enDict,
    uk: ukDict,
    pl: plDict,
  };

  return (
    <ClientOnly>
      <LocaleAware404 translations={translations} />
    </ClientOnly>
  );
}
