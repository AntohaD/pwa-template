import { notFound } from "next/navigation";

/**
 * Catch-all route that triggers 404 for any undefined routes
 */

interface CatchAllPageProps {
  params: Promise<{ lang: string; rest: string[] }>;
}

export default async function CatchAllPage({ params }: CatchAllPageProps) {
  // This page should never render - it always triggers not-found
  notFound();
}
