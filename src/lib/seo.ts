import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { defaultLocale, locales } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { CityMeta } from "@/lib/cities";
import { eventCitySlug, getCityMeta, getCityName, getCitySeo } from "@/lib/cities";
import { getCategorySeo } from "@/lib/category-seo";
import { getCityCategorySeo } from "@/lib/city-category-seo";
import { getCityWhenSeo, getWhenSeo, type WhenSlug } from "@/lib/time-seo";
import { sortEventsForDisplay } from "@/lib/event-sort";
import {
  eventSearchDescription,
  eventSearchTitle,
  buildWhenSearchCopy,
  buildListingSearchCopy,
  buildUntunedVenueSearchCopy,
  categorySearchTopic,
} from "@/lib/search-snippets";
import type { Event, EventCategory, Venue } from "@/lib/types";
import { coerceEventCategory } from "@/lib/categorize";
import { formatEventPlace } from "@/lib/event-location";
import { parseEventTimeWindow } from "@/lib/event-status";
import { getEventOgImageUrl, getEventImageUrl } from "@/lib/event-images";
import { getVenueImageUrl } from "@/lib/venue-images";
import { getVenueSeo } from "@/lib/venue-seo";
import { BRAND_SOCIAL_SAME_AS } from "@/lib/brand-social";
import { SITE_URL } from "@/lib/site-url";
import {
  isEventFree,
  resolveAdmissionPrice,
} from "@/lib/event-tickets";

export const SITE_NAME = "POP Events";
/** Query bust so Meta/WhatsApp refetch after we replace the same filename. */
export const DEFAULT_OG_IMAGE = "/og-image.jpg?v=20261130";
/** Square mark in the header — not the wide social card. */
const BRAND_LOGO_PATH = "/pop-home-logo.png";

const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  es: "es_DO",
  fr: "fr_DO",
};

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function localePath(locale: Locale, path = ""): string {
  const suffix = path.startsWith("/") ? path : path ? `/${path}` : "";
  return `/${locale}${suffix}`;
}

export function fillTemplate(
  template: string,
  vars: Record<string, string>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? "");
}

export function buildLanguageAlternates(path = ""): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of locales) {
    languages[locale] = absoluteUrl(localePath(locale, path));
  }
  languages["x-default"] = absoluteUrl(localePath(defaultLocale, path));
  return languages;
}

export function buildAlternates(locale: Locale, path = "") {
  return {
    canonical: absoluteUrl(localePath(locale, path)),
    languages: buildLanguageAlternates(path),
  };
}

export function resolveImageUrl(image?: string): string | undefined {
  if (!image) return undefined;
  return image.startsWith("http") ? image : absoluteUrl(image);
}

/** Absolute media URL with query/hash stripped — Facebook's crawler is picky about both. */
export function canonicalMediaUrl(image?: string): string | undefined {
  const resolved = resolveImageUrl(image);
  if (!resolved) return undefined;
  try {
    const url = new URL(resolved);
    url.search = "";
    url.hash = "";
    return url.toString();
  } catch {
    return resolved;
  }
}

function mimeFromImageUrl(url: string): string | undefined {
  const path = url.split("?")[0]?.toLowerCase() ?? "";
  if (path.endsWith(".png")) return "image/png";
  if (path.endsWith(".webp")) return "image/webp";
  if (path.endsWith(".jpg") || path.endsWith(".jpeg")) return "image/jpeg";
  return undefined;
}

type EventOgImage = {
  url: string;
  alt: string;
  width?: number;
  height?: number;
  type?: string;
};

/**
 * Landscape OG first (Facebook), then the flyer last (WhatsApp uses the last
 * og:image). Cover-fitted /og/events avoids black-bar letterboxing that WA drops.
 */
function eventOpenGraphImages(event: Event): EventOgImage[] {
  const images: EventOgImage[] = [];
  const ogPath = getEventOgImageUrl(event.id);
  if (ogPath) {
    images.push({
      url: canonicalMediaUrl(ogPath) ?? absoluteUrl(ogPath),
      alt: event.title,
      width: 1200,
      height: 630,
      type: "image/jpeg",
    });
  }

  const flyer =
    canonicalMediaUrl(event.imageUrl) ??
    canonicalMediaUrl(getEventImageUrl(event.id));
  if (flyer && flyer !== images[0]?.url) {
    images.push({
      url: flyer,
      alt: event.title,
      type: mimeFromImageUrl(flyer),
    });
  }

  if (images.length > 0) return images;

  return [
    {
      url: absoluteUrl(DEFAULT_OG_IMAGE),
      alt: event.title,
      width: 1200,
      height: 630,
      type: "image/jpeg",
    },
  ];
}

export function defaultOpenGraph(
  locale: Locale,
  overrides: Metadata["openGraph"] = {},
): NonNullable<Metadata["openGraph"]> {
  return {
    siteName: SITE_NAME,
    locale: OG_LOCALE[locale],
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }],
    ...overrides,
  };
}

export function defaultTwitter(
  overrides: Metadata["twitter"] = {},
): NonNullable<Metadata["twitter"]> {
  return {
    card: "summary_large_image",
    images: [absoluteUrl(DEFAULT_OG_IMAGE)],
    ...overrides,
  };
}

function snippetOrder(events: Event[]): Event[] {
  if (events.length < 2) return events;
  return sortEventsForDisplay(events, {
    recurringLast: true,
    oneTimeFirst: true,
    pinTodayOneOffs: true,
  });
}

function withLiveSnippet(
  fallback: { title: string; description: string },
  live: { title: string; description: string } | null,
): { title: string; description: string } {
  return {
    title: live?.title ?? fallback.title,
    description: live?.description ?? fallback.description,
  };
}

export function buildHomeMetadata(
  locale: Locale,
  dict: Dictionary,
  events: Event[] = [],
  city?: CityMeta | null,
): Metadata {
  const alternates = buildAlternates(locale);
  const { title, description } = withLiveSnippet(
    city ? getCitySeo(city, locale) : dict.meta,
    buildListingSearchCopy(
      locale,
      snippetOrder(events),
      city
        ? {
            kind: "city",
            place: getCityName(city, locale),
            scope: "city",
          }
        : {
            kind: "home",
            place: "Puerto Plata",
            scope: "region",
          },
    ),
  );
  return {
    title,
    description,
    alternates,
    openGraph: defaultOpenGraph(locale, {
      title,
      description,
      url: alternates.canonical,
    }),
    twitter: defaultTwitter({
      title,
      description,
    }),
  };
}

export function buildCruiseMetadata(
  locale: Locale,
  dict: Dictionary,
  port: "taino-bay" | "amber-cove",
): Metadata {
  const path = `/cruise/${port}`;
  const portName =
    port === "taino-bay" ? dict.cruise.tainoBay : dict.cruise.amberCove;
  const title = fillTemplate(dict.cruise.metaTitle, { port: portName });
  const description = fillTemplate(dict.cruise.metaDescription, {
    port: portName,
  });
  const alternates = buildAlternates(locale, path);
  return {
    title,
    description,
    alternates,
    openGraph: defaultOpenGraph(locale, {
      title,
      description,
      url: alternates.canonical,
    }),
    twitter: defaultTwitter({ title, description }),
  };
}

export function buildCruiseLoopMetadata(
  locale: Locale,
  dict: Dictionary,
  port: "taino-bay" | "amber-cove",
  loopId: keyof Dictionary["cruise"]["loops"],
): Metadata {
  const path = `/cruise/${port}/${loopId}`;
  const portName =
    port === "taino-bay" ? dict.cruise.tainoBay : dict.cruise.amberCove;
  const loop = dict.cruise.loops[loopId];
  const title = fillTemplate(dict.cruise.loopMetaTitle, {
    loop: loop.title,
    port: portName,
  });
  const description = fillTemplate(dict.cruise.loopMetaDescription, {
    body: loop.body,
  });
  const alternates = buildAlternates(locale, path);
  return {
    title,
    description,
    alternates,
    openGraph: defaultOpenGraph(locale, {
      title,
      description,
      url: alternates.canonical,
    }),
    twitter: defaultTwitter({ title, description }),
  };
}

export function categoryListingSeo(
  locale: Locale,
  categoryId: EventCategory,
  events: Event[] = [],
): { title: string; description: string } {
  return withLiveSnippet(
    getCategorySeo(locale, categoryId),
    buildListingSearchCopy(locale, snippetOrder(events), {
      kind: "category",
      place: "Puerto Plata",
      scope: "region",
      topic: categorySearchTopic(locale, categoryId),
    }),
  );
}

export function buildCategoryMetadata(
  locale: Locale,
  categoryId: EventCategory,
  events: Event[] = [],
): Metadata {
  const path = `/category/${categoryId}`;
  const { title, description } = categoryListingSeo(locale, categoryId, events);
  const alternates = buildAlternates(locale, path);

  return {
    title,
    description,
    alternates,
    openGraph: defaultOpenGraph(locale, {
      title,
      description,
      url: alternates.canonical,
    }),
    twitter: defaultTwitter({ title, description }),
  };
}

export function cityListingSeo(
  locale: Locale,
  city: CityMeta,
  events: Event[] = [],
): { title: string; description: string } {
  return withLiveSnippet(
    getCitySeo(city, locale),
    buildListingSearchCopy(locale, snippetOrder(events), {
      kind: "city",
      place: getCityName(city, locale),
      scope: "city",
    }),
  );
}

export function buildCityMetadata(
  locale: Locale,
  city: CityMeta,
  events: Event[] = [],
): Metadata {
  const path = `/city/${city.slug}`;
  const { title, description } = cityListingSeo(locale, city, events);
  const alternates = buildAlternates(locale, path);

  return {
    title,
    description,
    alternates,
    openGraph: defaultOpenGraph(locale, {
      title,
      description,
      url: alternates.canonical,
    }),
    twitter: defaultTwitter({ title, description }),
  };
}

export function buildWhenMetadata(
  locale: Locale,
  slug: WhenSlug,
  events: Event[] = [],
): Metadata {
  const path = `/when/${slug}`;
  const fallback = getWhenSeo(locale, slug);
  const live = buildWhenSearchCopy(locale, slug, events);
  const title = live?.title ?? fallback.title;
  const description = live?.description ?? fallback.description;
  const alternates = buildAlternates(locale, path);

  return {
    title,
    description,
    alternates,
    openGraph: defaultOpenGraph(locale, {
      title,
      description,
      url: alternates.canonical,
    }),
    twitter: defaultTwitter({ title, description }),
  };
}

export function cityWhenListingSeo(
  locale: Locale,
  city: CityMeta,
  slug: WhenSlug,
  events: Event[] = [],
): { title: string; description: string; h1: string; intro: string } {
  const fallback = getCityWhenSeo(locale, city, slug);
  const place = getCityName(city, locale);
  const live = buildWhenSearchCopy(locale, slug, events, place);
  return {
    title: live?.title ?? fallback.title,
    description: live?.description ?? fallback.description,
    h1: live?.h1 ?? fallback.h1,
    intro: live?.intro ?? fallback.intro,
  };
}

export function buildCityWhenMetadata(
  locale: Locale,
  city: CityMeta,
  slug: WhenSlug,
  events: Event[] = [],
): Metadata {
  const path = `/city/${city.slug}/when/${slug}`;
  const { title, description } = cityWhenListingSeo(locale, city, slug, events);
  const alternates = buildAlternates(locale, path);

  return {
    title,
    description,
    alternates,
    openGraph: defaultOpenGraph(locale, {
      title,
      description,
      url: alternates.canonical,
    }),
    twitter: defaultTwitter({ title, description }),
  };
}

export function cityCategoryListingSeo(
  locale: Locale,
  city: CityMeta,
  categoryId: EventCategory,
  categoryLabel: string,
  events: Event[] = [],
): { title: string; description: string } {
  return withLiveSnippet(
    getCityCategorySeo(locale, city, categoryId, categoryLabel),
    buildListingSearchCopy(locale, snippetOrder(events), {
      kind: "category",
      place: getCityName(city, locale),
      scope: "city",
      topic: categorySearchTopic(locale, categoryId),
    }),
  );
}

export function buildCityCategoryMetadata(
  locale: Locale,
  city: CityMeta,
  categoryId: EventCategory,
  categoryLabel: string,
  events: Event[] = [],
): Metadata {
  const path = `/city/${city.slug}/category/${categoryId}`;
  const { title, description } = cityCategoryListingSeo(
    locale,
    city,
    categoryId,
    categoryLabel,
    events,
  );
  const alternates = buildAlternates(locale, path);

  return {
    title,
    description,
    alternates,
    openGraph: defaultOpenGraph(locale, {
      title,
      description,
      url: alternates.canonical,
    }),
    twitter: defaultTwitter({ title, description }),
  };
}

export function buildVenueMetadata(
  locale: Locale,
  dict: Dictionary,
  venue: Venue,
  events: Event[] = [],
): Metadata {
  const path = `/venue/${venue.slug}`;
  const tuned = getVenueSeo(venue.slug, locale);
  const generated = tuned
    ? null
    : buildUntunedVenueSearchCopy(locale, venue, events);
  const title =
    tuned?.title ??
    generated?.title ??
    fillTemplate(dict.seo.venueTitle, { venue: venue.name });
  const description =
    tuned?.description ??
    generated?.description ??
    fillTemplate(dict.seo.venueDescription, {
      venue: venue.name,
      city: venue.city,
      description: venue.description,
    });
  const alternates = buildAlternates(locale, path);
  const image = resolveImageUrl(venue.imageUrl ?? getVenueImageUrl(venue.slug));

  return {
    title,
    description,
    alternates,
    openGraph: defaultOpenGraph(locale, {
      title,
      description,
      url: alternates.canonical,
      ...(image ? { images: [{ url: image }] } : {}),
    }),
    twitter: defaultTwitter({
      title,
      description,
      ...(image ? { images: [image] } : {}),
    }),
  };
}

export function buildVenuesDirectoryMetadata(
  locale: Locale,
  dict: Dictionary,
): Metadata {
  const path = "/venues";
  const title = dict.venues.directory.metaTitle;
  const description = dict.venues.directory.metaDescription;
  const alternates = buildAlternates(locale, path);

  return {
    title,
    description,
    alternates,
    openGraph: defaultOpenGraph(locale, {
      title,
      description,
      url: alternates.canonical,
    }),
    twitter: defaultTwitter({ title, description }),
  };
}

export function buildVenueItemListJsonLd(
  venues: Venue[],
  listName: string,
  locale: Locale,
  listPath: string,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: listName,
    url: absoluteUrl(listPath),
    numberOfItems: venues.length,
    itemListElement: venues.map((venue, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(localePath(locale, `/venue/${venue.slug}`)),
      name: venue.name,
    })),
  };
}

export function buildVenuesDirectoryJsonLd(
  locale: Locale,
  dict: Dictionary,
  venues: Venue[],
): Record<string, unknown>[] {
  const path = localePath(locale, "/venues");
  return [
    buildCollectionPageJsonLd(
      dict.venues.directory.metaTitle,
      dict.venues.directory.metaDescription,
      locale,
      path,
    ),
    buildVenueItemListJsonLd(
      venues,
      dict.venues.directory.title,
      locale,
      path,
    ),
    buildBreadcrumbJsonLd([
      { name: dict.seo.siteName, path: localePath(locale) },
      { name: dict.venues.directory.title, path },
    ]),
  ];
}

export function buildEventMetadata(
  locale: Locale,
  event: Event,
  shareUrl: string,
): Metadata {
  const path = `/event/${event.id}`;
  const images = eventOpenGraphImages(event);
  const alternates = buildAlternates(locale, path);

  const title = eventSearchTitle(event, locale);
  const description = eventSearchDescription(event, locale);

  return {
    title,
    description,
    alternates,
    openGraph: defaultOpenGraph(locale, {
      title,
      description,
      url: shareUrl,
      type: "website",
      images,
    }),
    twitter: defaultTwitter({
      title,
      description,
      images: [images[0].url],
    }),
  };
}

function attendanceMode(format: Event["format"]): string {
  switch (format) {
    case "digital":
      return "https://schema.org/OnlineEventAttendanceMode";
    case "hybrid":
      return "https://schema.org/MixedEventAttendanceMode";
    default:
      return "https://schema.org/OfflineEventAttendanceMode";
  }
}

/** Atlantic Standard Time (Dominican Republic) — no DST. */
const AST_OFFSET = "-04:00";

function minutesToTime24(minutes: number): string {
  const normalized = ((minutes % (24 * 60)) + 24 * 60) % (24 * 60);
  const hours = Math.floor(normalized / 60);
  const mins = normalized % 60;
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}:00`;
}

function parseTimeTo24h(time: string): string | undefined {
  const match = time.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i);
  if (!match) return undefined;

  let hours = Number.parseInt(match[1], 10);
  const minutes = match[2] ?? "00";
  const meridiem = match[3].toUpperCase();

  if (meridiem === "PM" && hours < 12) hours += 12;
  if (meridiem === "AM" && hours === 12) hours = 0;

  return `${String(hours).padStart(2, "0")}:${minutes}:00`;
}

function eventStartIso(event: Event): string {
  const window = parseEventTimeWindow(event.time);
  if (window) {
    return `${event.date}T${minutesToTime24(window.start)}${AST_OFFSET}`;
  }
  if (event.time) {
    const parsed = parseTimeTo24h(event.time);
    if (parsed) return `${event.date}T${parsed}${AST_OFFSET}`;
  }
  // Date-only when the hour is unknown (Google guideline).
  return event.date;
}

function eventEndIso(event: Event): string {
  const endDay = event.endDate?.trim() || event.date;
  const window = parseEventTimeWindow(event.time);
  if (window) {
    return `${endDay}T${minutesToTime24(window.end)}${AST_OFFSET}`;
  }
  if (event.time) {
    const parsed = parseTimeTo24h(event.time);
    if (parsed) {
      const [hours, minutes] = parsed.split(":").map(Number);
      return `${endDay}T${minutesToTime24(hours * 60 + minutes + 120)}${AST_OFFSET}`;
    }
  }
  return endDay;
}

/** Best-effort numeric price for Schema.org Offer (returns undefined if unparseable). */
function parseOfferPrice(admissionPrice: string): number | undefined {
  const cleaned = admissionPrice.replace(/,/g, "").replace(/\s/g, " ");
  const match = cleaned.match(/(\d+(?:\.\d+)?)/);
  if (!match) return undefined;
  const value = Number.parseFloat(match[1]);
  return Number.isFinite(value) ? value : undefined;
}

function inferPriceCurrency(admissionPrice?: string): string {
  if (!admissionPrice) return "DOP";
  if (/US\$|USD|\$/i.test(admissionPrice) && !/RD\$/i.test(admissionPrice)) {
    return "USD";
  }
  if (/€|EUR/i.test(admissionPrice)) return "EUR";
  return "DOP";
}

/**
 * When tickets went on sale is rarely known for aggregated listings.
 * Use a stable ISO datetime ~60 days before the event (AST, no DST).
 */
function offerValidFrom(event: Event): string {
  const match = event.date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return `${event.date}T00:00:00${AST_OFFSET}`;

  const day = new Date(
    Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])),
  );
  day.setUTCDate(day.getUTCDate() - 60);
  const y = day.getUTCFullYear();
  const m = String(day.getUTCMonth() + 1).padStart(2, "0");
  const d = String(day.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}T09:00:00${AST_OFFSET}`;
}

function buildEventOffers(
  event: Event,
  pageUrl: string,
): Record<string, unknown> {
  const offerUrl = event.ticketUrl ?? event.sourceUrl ?? pageUrl;
  const validFrom = offerValidFrom(event);
  const base = {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    url: offerUrl,
    validFrom,
  } as const;

  // Curated / explicit free — including free-entry copy via isEventFree.
  if (isEventFree(event)) {
    return { ...base, price: 0, priceCurrency: "DOP" };
  }

  const admission = resolveAdmissionPrice(event);
  const numericPrice = admission ? parseOfferPrice(admission) : undefined;
  if (numericPrice != null) {
    return {
      ...base,
      price: numericPrice,
      priceCurrency: inferPriceCurrency(admission),
      name: admission,
    };
  }

  // Call-for-pricing / ticket link without a known door amount: still emit
  // Offer (GSC "missing offers") with currency; omit numeric price rather than
  // inventing one (keeps priceCurrency present for rich-result checks).
  if (event.ticketUrl || event.callForPricing || event.isFree === false) {
    return { ...base, priceCurrency: "DOP" };
  }

  // No pricing signals → treat as open/free for schema (same as before).
  return { ...base, price: 0, priceCurrency: "DOP" };
}

function buildEventOrganizer(
  event: Event,
  locale: Locale,
): Record<string, unknown> {
  if (event.venue) {
    return {
      "@type": "Organization",
      name: event.venue,
      url: event.venueSlug
        ? absoluteUrl(localePath(locale, `/venue/${event.venueSlug}`))
        : absoluteUrl(localePath(locale)),
    };
  }
  return {
    "@type": "Organization",
    name: SITE_NAME,
    url: absoluteUrl(localePath(locale)),
  };
}

/** Lineup rows that are promos/divisions, not billed acts. */
const NON_PERFORMER_LINEUP =
  /^(cash prizes?|premios?( en efectivo)?|prix en cash|2x1|rd\$|us\$|free|gratis|entrada|cover|open format|c\/b\/a|45\+|mixed|dobles|doubles|round.?robin|divisions?)\b/i;

function buildEventPerformers(
  event: Event,
): Record<string, unknown> | Record<string, unknown>[] {
  const names = (event.lineup ?? [])
    .map((name) => name.trim())
    .filter((name) => name.length > 0 && !NON_PERFORMER_LINEUP.test(name));

  if (names.length > 0) {
    const performers = names.map((name) => ({
      "@type": "PerformingGroup" as const,
      name,
    }));
    return performers.length === 1 ? performers[0] : performers;
  }

  // GSC recommends performer — fall back to the venue night (or POP) when no
  // billed lineup, rather than omitting the field on ~half the catalog.
  return {
    "@type": "PerformingGroup",
    name: event.venue?.trim() || SITE_NAME,
  };
}

function buildEventImage(event: Event): string {
  return eventOpenGraphImages(event)[0].url;
}

export function buildEventJsonLd(
  event: Event,
  locale: Locale,
  url: string,
): Record<string, unknown> {
  const image = buildEventImage(event);
  const placeName = formatEventPlace(event);
  const offers = buildEventOffers(event, url);
  const performers = buildEventPerformers(event);

  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.description,
    startDate: eventStartIso(event),
    endDate: eventEndIso(event),
    eventAttendanceMode: attendanceMode(event.format),
    eventStatus: "https://schema.org/EventScheduled",
    inLanguage: locale,
    url,
    image: [image],
    location: {
      "@type": "Place",
      name: placeName,
      address: {
        "@type": "PostalAddress",
        addressLocality: event.location,
        addressCountry: "DO",
        ...(event.address ? { streetAddress: event.address } : {}),
      },
      ...(event.lat != null && event.lng != null
        ? {
            geo: {
              "@type": "GeoCoordinates",
              latitude: event.lat,
              longitude: event.lng,
            },
          }
        : {}),
    },
    organizer: buildEventOrganizer(event, locale),
    performer: performers,
    offers,
    ...(event.sourceUrl ? { sameAs: [event.sourceUrl] } : {}),
  };
}

export function buildOrganizationJsonLd(locale: Locale, dict: Dictionary) {
  const url = absoluteUrl(localePath(locale));
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    alternateName: "POP Eventos",
    url,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl(BRAND_LOGO_PATH),
      width: 192,
      height: 192,
    },
    slogan: dict.hero.regionTagline,
    description: dict.meta.description,
    sameAs: [...BRAND_SOCIAL_SAME_AS],
    areaServed: [
      {
        "@type": "AdministrativeArea",
        name: "Puerto Plata Province, Dominican Republic",
      },
      { "@type": "City", name: "Puerto Plata" },
      { "@type": "City", name: "Sosúa" },
      { "@type": "City", name: "Cabarete" },
    ],
  };
}

/** One JSON-LD object. A top-level array makes some brand scrapers throw. */
export function buildBrandJsonLd(locale: Locale, dict: Dictionary) {
  const organization = buildOrganizationJsonLd(locale, dict);
  const website = buildWebSiteJsonLd(locale, dict);
  const { "@context": _orgContext, ...orgNode } = organization;
  const { "@context": _siteContext, ...siteNode } = website;
  return {
    "@context": "https://schema.org",
    "@graph": [orgNode, siteNode],
  };
}

export function buildWebSiteJsonLd(locale: Locale, dict: Dictionary) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    description: dict.meta.description,
    url: absoluteUrl(localePath(locale)),
    inLanguage: locale,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: absoluteUrl(localePath(locale)),
    },
  };
}

/** Home → city (when known) → category → event title. */
export function buildEventBreadcrumbItems(
  event: Event,
  locale: Locale,
  dict: Dictionary,
): Array<{ name: string; path: string }> {
  const items: Array<{ name: string; path: string }> = [
    { name: dict.seo.siteName, path: localePath(locale) },
  ];
  const citySlug = eventCitySlug(event);
  if (citySlug) {
    const city = getCityMeta(citySlug);
    if (city) {
      items.push({
        name: getCityName(city, locale),
        path: localePath(locale, `/city/${citySlug}`),
      });
    }
  }
  // Coerce unknown/legacy category ids so ListItem.name is never blank for GSC.
  const category = coerceEventCategory(event);
  items.push({
    name: dict.categories[category],
    path: citySlug
      ? localePath(locale, `/city/${citySlug}/category/${category}`)
      : localePath(locale, `/category/${category}`),
  });
  items.push({
    name: event.title,
    path: localePath(locale, `/event/${event.id}`),
  });
  return items;
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
) {
  // Google requires name or item.name on every ListItem; drop blank crumbs
  // (JSON.stringify would also omit undefined names and trigger GSC errors).
  const crumbs = items
    .map((item) => ({
      name: typeof item.name === "string" ? item.name.trim() : "",
      path: item.path,
    }))
    .filter((item) => item.name.length > 0);

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildItemListJsonLd(
  events: Event[],
  listName: string,
  locale: Locale,
  listPath: string,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: listName,
    url: absoluteUrl(listPath),
    numberOfItems: events.length,
    itemListElement: events.slice(0, 10).map((event, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(localePath(locale, `/event/${event.id}`)),
      name: event.title,
    })),
  };
}

export function buildCollectionPageJsonLd(
  name: string,
  description: string,
  locale: Locale,
  path: string,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: absoluteUrl(path),
    inLanguage: locale,
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: absoluteUrl(localePath(locale)),
    },
  };
}

export function buildListingPageJsonLd(
  locale: Locale,
  path: string,
  seo: { title: string; description: string },
  listName: string,
  events: Event[],
  breadcrumbs: Array<{ name: string; path: string }>,
): Record<string, unknown>[] {
  return [
    buildCollectionPageJsonLd(seo.title, seo.description, locale, path),
    buildItemListJsonLd(events, listName, locale, path),
    buildBreadcrumbJsonLd(breadcrumbs),
  ];
}

export function buildLocalBusinessJsonLd(
  venue: Venue,
  locale: Locale,
  events: Event[] = [],
): Record<string, unknown> {
  const url = absoluteUrl(localePath(locale, `/venue/${venue.slug}`));
  const tuned = getVenueSeo(venue.slug, locale);
  const schemaType = tuned?.schemaType ?? "LocalBusiness";
  const locality = tuned?.addressLocality ?? venue.city;
  const image = resolveImageUrl(venue.imageUrl ?? getVenueImageUrl(venue.slug));
  const description =
    tuned?.description ??
    buildUntunedVenueSearchCopy(locale, venue, events).description;

  return {
    "@context": "https://schema.org",
    "@type": schemaType,
    name: venue.name,
    description,
    url,
    ...(image ? { image } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: locality,
      addressRegion: "Puerto Plata",
      addressCountry: "DO",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: venue.lat,
      longitude: venue.lng,
    },
    inLanguage: locale,
    ...(venue.website ? { sameAs: [venue.website] } : {}),
    ...(venue.phone ? { telephone: venue.phone } : {}),
  };
}
