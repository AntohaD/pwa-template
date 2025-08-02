import {
  SparklesIcon,
  DevicePhoneMobileIcon,
  BoltIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";
import { Button } from "@/components/ui/button";
import { InstallPrompt } from "@/components/pwa/install-prompt";
import { OfflineStatus } from "@/components/pwa/offline-status";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { ClientOnly } from "@/components/ui/client-only";
import { getDictionary } from "./dictionaries";
import { type Locale } from "@/lib/locales";

interface HomePageProps {
  params: Promise<{ lang: string }>;
}

export default async function HomePage({ params }: HomePageProps) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  const features = [
    {
      icon: BoltIcon,
      title: dict.home.features.lightningFast.title,
      description: dict.home.features.lightningFast.description,
    },
    {
      icon: DevicePhoneMobileIcon,
      title: dict.home.features.mobileFirst.title,
      description: dict.home.features.mobileFirst.description,
    },
    {
      icon: ShieldCheckIcon,
      title: dict.home.features.secureReliable.title,
      description: dict.home.features.secureReliable.description,
    },
    {
      icon: SparklesIcon,
      title: dict.home.features.modernUI.title,
      description: dict.home.features.modernUI.description,
    },
    {
      icon: BoltIcon,
      title: dict.home.features.pwaReady.title,
      description: dict.home.features.pwaReady.description,
    },
    {
      icon: ShieldCheckIcon,
      title: dict.home.features.typeSafe.title,
      description: dict.home.features.typeSafe.description,
    },
  ];

  const technologies = [
    { name: "Next.js", version: "15.4.5", icon: "⚡" },
    { name: "React", version: "19.1.0", icon: "⚛️" },
    { name: "Tailwind", version: "4.1.0", icon: "🎨" },
    { name: "TypeScript", version: "5.7.0", icon: "📘" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Language Switcher */}
      <ClientOnly>
        <div className="fixed top-4 right-4 z-50">
          <LanguageSwitcher currentLang={lang} translations={dict.languages} />
        </div>
      </ClientOnly>

      {/* Offline Status */}
      <ClientOnly>
        <OfflineStatus translations={dict.pwa.offline} />
      </ClientOnly>

      {/* Install Prompt */}
      <ClientOnly>
        <InstallPrompt translations={dict.pwa.install} />
      </ClientOnly>

      {/* Hero Section */}
      <section className="relative px-4 pt-16 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600">
              <SparklesIcon className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              {dict.home.hero.title}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                {dict.home.hero.subtitle}
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
              {dict.home.hero.description}
            </p>
          </div>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white"
            >
              {dict.home.hero.getStarted}
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              {dict.home.hero.viewDocs}
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              {dict.home.features.title}
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              {dict.home.features.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all hover:shadow-lg"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-purple-600">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="px-4 py-16 sm:px-6 lg:px-8 bg-gray-50">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-8">
            {dict.home.technologies.title}
          </h2>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm border border-gray-200"
              >
                <div className="text-2xl mb-2">{tech.icon}</div>
                <div className="font-semibold text-gray-900">{tech.name}</div>
                <div className="text-sm text-gray-500">{tech.version}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            {dict.home.cta.title}
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            {dict.home.cta.description}
          </p>
          <div className="mt-8">
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              {dict.home.cta.install}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
