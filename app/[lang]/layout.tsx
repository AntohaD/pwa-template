import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/lib/locales";
import { config } from "@/lib/config";
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: config.app.name,
    template: `%s | ${config.app.name}`,
  },
  description: config.app.description,
  manifest: "/manifest.json",
  keywords: [
    "PWA",
    "Next.js",
    "React",
    "Tailwind CSS",
    "Progressive Web App",
    "TypeScript",
  ],
  authors: [{ name: "Next.js PWA Template" }],
  creator: "Next.js PWA Template",
  publisher: "Next.js PWA Template",
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: config.app.name,
  },
  formatDetection: {
    telephone: false,
  },
  other: {
    "mobile-web-app-capable": "yes",
    "msapplication-TileColor": "#3b82f6",
    "msapplication-tap-highlight": "no",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: config.app.url,
    siteName: config.app.name,
    title: config.app.name,
    description: config.app.description,
  },
  twitter: {
    card: "summary_large_image",
    title: config.app.name,
    description: config.app.description,
  },
  metadataBase: new URL(config.app.url),
};

export const viewport: Viewport = {
  themeColor: "#3b82f6",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export async function generateStaticParams() {
  return locales.map((locale) => ({ lang: locale }));
}

interface RootLayoutProps {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

export default async function RootLayout({
  children,
  params,
}: RootLayoutProps) {
  const { lang } = await params;

  // Validate that the incoming `lang` parameter is valid
  // Use a more defensive approach to prevent hydration mismatches
  const isValidLocale = locales.includes(lang as Locale);
  if (!isValidLocale) {
    notFound();
  }

  // Ensure we use a valid locale
  const validLang = isValidLocale ? lang : "en";

  return (
    <html lang={validLang} className={inter.variable}>
      <body
        className="min-h-screen bg-gray-50 font-sans antialiased"
        suppressHydrationWarning={true}
      >
        <div id="__next" className="min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
