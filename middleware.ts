import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { locales } from "@/lib/locales";

// Get the preferred locale, similar to above or using a library
function getLocale(request: NextRequest) {
  // Check if there is any supported locale in the pathname
  const { pathname } = request.nextUrl;
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) return;

  // Check for Accept-Language header
  const acceptLanguage = request.headers.get("Accept-Language");
  if (acceptLanguage) {
    // Simple language detection based on Accept-Language header
    if (acceptLanguage.includes("uk") || acceptLanguage.includes("ua"))
      return "uk";
    if (acceptLanguage.includes("pl")) return "pl";
  }

  // Default to English
  return "en";
}

export function middleware(request: NextRequest) {
  // Check if there is any supported locale in the pathname
  const { pathname } = request.nextUrl;
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) return;

  // Redirect if there is no locale
  const locale = getLocale(request);
  request.nextUrl.pathname = `/${locale}${pathname}`;
  // e.g. incoming request is /products
  // The new URL is now /en/products
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: [
    // Skip all internal paths (_next, api, static files)
    "/((?!api|_next/static|_next/image|favicon.ico|icon|apple-touch-icon|manifest.json|sw.js|robots.txt).*)",
  ],
};
