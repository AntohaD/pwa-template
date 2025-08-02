import Link from "next/link";

/**
 * Global not-found page
 * This handles cases where users access invalid routes outside of the [lang] segment
 * Uses English as default since middleware should handle locale detection for valid routes
 */

export default function GlobalNotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center px-4 py-16">
      <div className="mx-auto max-w-2xl text-center">
        {/* Error Icon and Number */}
        <div className="mb-8">
          <div className="mb-4">
            <h1 className="text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500 sm:text-9xl">
              404
            </h1>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Page Not Found
          </h2>

          <p className="mt-6 text-lg text-gray-600 max-w-prose mx-auto">
            Sorry, we couldn&apos;t find the page you&apos;re looking for.
            Please check the URL or return to the homepage.
          </p>
        </div>

        {/* Action Button */}
        <div className="mb-12">
          <Link
            href="/en"
            className="inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 bg-blue-600 text-white hover:bg-blue-700 px-6 py-3 text-lg"
          >
            <svg
              className="mr-2 h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
