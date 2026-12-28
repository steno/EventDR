import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { EventsMapPage } from "@/components/EventsMapPage";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { eventsWithMapPins, slimEventsForMap } from "@/lib/map-events";
import { isCruiseCallEvent } from "@/lib/cruise-call-events";
import { getPublicEvents } from "@/lib/public-events";
import { buildAlternates } from "@/lib/seo";

// On-demand ISR. Prebuilding catalog pages SIGKILLs the Netlify worker.
export const revalidate = 120;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};

  const dict = getDictionary(locale);
  return {
    title: dict.map.metaTitle,
    description: dict.map.metaDescription,
    alternates: buildAlternates(locale, "/map"),
  };
}

// Venue deep-links (?venue=) are 301-stripped in middleware and passed via
// sessionStorage (`takeMapVenueFocus`), so this page stays ISR-cacheable.
export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  // Pin cards show the event bill — list payloads strip descriptions.
  const catalog = await getPublicEvents({ locale, keepDescription: true });
  const events = slimEventsForMap([
    ...eventsWithMapPins(catalog),
    ...catalog.filter((event) => isCruiseCallEvent(event)),
  ]);

  return (
    <>
      <link
        rel="preconnect"
        href="https://tiles.openfreemap.org"
        crossOrigin="anonymous"
      />
      <link rel="dns-prefetch" href="https://tiles.openfreemap.org" />
      <EventsMapPage
        locale={locale}
        dict={dict}
        initialEvents={events}
      />
    </>
  );
}
