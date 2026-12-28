import { cache } from "react";
import { unstable_cache } from "next/cache";
import type { Locale } from "@/i18n/config";
import { attachEventImages } from "@/lib/event-images";
import { attachTicketUrls } from "@/lib/event-tickets";
import { attachEventPhones } from "@/lib/event-phone";
import { localDateISO, materializeEventDates } from "@/lib/event-dates";
import { sortEventsForDisplay } from "@/lib/event-sort";
import { attachCoords, attachVenueSlugs, filterByVenueSlug, normalizeEventCoordsList } from "@/lib/geo";
import { applyCuratedEventPatches } from "@/lib/curated-events";
import { filterRemovedSeedEvents } from "@/lib/removed-seeds";
import { localizeEventsForDisplay } from "@/lib/localized-text";
import { getFallbackEvents, getFallbackForCategory } from "@/lib/fallback-events";
import { getCommunityEvents } from "@/lib/community-store";
import { fetchApprovedEvents } from "@/lib/firebase/events";
import { attachSeedCreatedAt } from "@/lib/seed-created-at";
import type { CitySlug } from "@/lib/cities";
import { eventMatchesCity } from "@/lib/cities";
import type { TimeRange } from "@/lib/filters";
import { filterByTimeRange } from "@/lib/filters";
import { eventInCategory, withResolvedCategories } from "@/lib/categorize";
import { LISTING_REVALIDATE_SECONDS } from "@/lib/http-cache";
import { slimEventsForList } from "@/lib/list-payload";
import { eventListingDedupeKey } from "@/lib/event-listing-dedupe";
import { filterLiveHiddenEvents } from "@/lib/live-hidden-events";
import {
  isCruiseCallEvent,
  mergeCruiseCallEvents,
} from "@/lib/cruise-call-events";
import { cruiseSlateRevision } from "@/lib/cruise";
import { ensureCruiseSlate } from "@/lib/cruise-slate";
import type { Event, EventCategory } from "@/lib/types";

export type PublicEventsFilter = {
  locale: Locale;
  category?: EventCategory;
  city?: CitySlug;
  venueSlug?: string;
  when?: Exclude<TimeRange, "all">;
  /** Keep ended one-offs (venue Past tab). Default drops them. */
  includePast?: boolean;
  /**
   * Keep full event descriptions. List pages strip them; the map pin card
   * needs the bill copy without a detail-page hop.
   */
  keepDescription?: boolean;
};

function isLiveCatalogEvent(event: Event): boolean {
  return materializeEventDates([event]).length > 0;
}

function mergeUniqueEvents(base: Event[], extra: Event[]): Event[] {
  const merged: Event[] = [];
  const seenId = new Map<string, number>();
  const seenTitles = new Set<string>();

  for (const event of [...base, ...extra]) {
    const titleKey = eventListingDedupeKey(event);
    const existingIndex = seenId.get(event.id);
    if (existingIndex !== undefined) {
      const existing = merged[existingIndex]!;
      if (!isLiveCatalogEvent(existing) && isLiveCatalogEvent(event)) {
        merged[existingIndex] = event;
      }
      continue;
    }
    if (seenTitles.has(titleKey)) continue;
    seenId.set(event.id, merged.length);
    seenTitles.add(titleKey);
    merged.push(event);
  }

  return merged;
}

function applyScopeFilters(events: Event[], filter: PublicEventsFilter): Event[] {
  let result = attachVenueSlugs(filterRemovedSeedEvents(events));

  if (filter.venueSlug) {
    result = filterByVenueSlug(result, filter.venueSlug);
  }
  if (filter.city) {
    result = result.filter((event) => eventMatchesCity(event, filter.city!));
  }
  if (filter.category) {
    result = result.filter(
      (event) =>
        !isCruiseCallEvent(event) && eventInCategory(event, filter.category!),
    );
  }

  result = materializeEventDates(result, new Date(), {
    includePastOneOffs: Boolean(filter.includePast),
  });

  if (filter.when) {
    result = filterByTimeRange(result, filter.when);
  }

  return result;
}

async function loadPublicEvents(filter: PublicEventsFilter): Promise<Event[]> {
  const { locale, category, venueSlug } = filter;
  await ensureCruiseSlate();

  let events = category
    ? getFallbackForCategory(category, locale)
    : getFallbackEvents(locale);

  events = mergeUniqueEvents(events, getCommunityEvents());
  events = mergeCruiseCallEvents(events, locale, new Date(), {
    includePast: Boolean(filter.includePast),
  });

  // Same as nearby-tonight: Firestore + admin SDK during SSG of ~400 pages
  // OOMs Netlify workers (SIGKILL). ISR/runtime still loads approved events.
  if (process.env.NEXT_PHASE !== "phase-production-build") {
    try {
      const dbEvents = normalizeEventCoordsList(
        await fetchApprovedEvents({ category, venueSlug, locale }),
      );
      // Seed catalog first — same as venue coords: seed date/series bumps win
      // over stale Firestore copies of the same id. Firebase still fills gaps
      // and can replace a seed that is no longer live.
      events = mergeUniqueEvents(
        events,
        localizeEventsForDisplay(dbEvents, locale),
      );
    } catch {
      // Firebase may be unavailable at build time.
    }
  }

  events = applyScopeFilters(events, filter);
  events = attachCoords(events);
  events = sortEventsForDisplay(events, {
    recurringLast: true,
    // Multi-day festivals beat weekly/daily evergreens in every list — not
    // only when a category filter is set (time-range cards otherwise lose to
    // single-kickoff recurring nights via hasRange).
    oneTimeFirst: true,
    pinTodayOneOffs: Boolean(category),
    discoveryMode: Boolean(category),
    preferPrimaryCategory: category,
  });
  // Curated patches may update localized copy — resolve locale after merging.
  events = applyCuratedEventPatches(events);
  events = localizeEventsForDisplay(events, locale);
  // Fill missing createdAt for home “Recently added” (Firebase may omit it).
  events = attachSeedCreatedAt(events);
  events = attachEventPhones(events);
  events = attachTicketUrls(events);
  events = attachEventImages(events, locale);
  events = events.map(withResolvedCategories);

  // List routes serialize into RSC/HTML — drop long descriptions.
  // Map pin cards keep the bill copy (`keepDescription`).
  return filter.keepDescription ? events : slimEventsForList(events);
}

const getCachedPublicEvents = unstable_cache(
  async (
    _dayKey: string,
    _slateKey: string,
    locale: Locale,
    category: string,
    city: string,
    venueSlug: string,
    when: string,
    includePast: string,
    keepDescription: string,
  ) =>
    loadPublicEvents({
      locale,
      category: (category || undefined) as EventCategory | undefined,
      city: (city || undefined) as CitySlug | undefined,
      venueSlug: venueSlug || undefined,
      when: (when || undefined) as Exclude<TimeRange, "all"> | undefined,
      includePast: includePast === "1",
      keepDescription: keepDescription === "1",
    }),
  ["public-events-v25"],
  { revalidate: LISTING_REVALIDATE_SECONDS, tags: ["events"] },
);

const getPublicEventsForRequest = cache(
  async (
    locale: Locale,
    category: string,
    city: string,
    venueSlug: string,
    when: string,
    includePast: string,
    keepDescription: string,
  ): Promise<Event[]> => {
    const filter: PublicEventsFilter = {
      locale,
      category: (category || undefined) as EventCategory | undefined,
      city: (city || undefined) as CitySlug | undefined,
      venueSlug: venueSlug || undefined,
      when: (when || undefined) as Exclude<TimeRange, "all"> | undefined,
      includePast: includePast === "1",
      keepDescription: keepDescription === "1",
    };
    const slate = await ensureCruiseSlate();
    const events = await getCachedPublicEvents(
      // Bust the data cache at midnight AST so weekday/daily dates can't stick
      // from yesterday while the payload is still within revalidate.
      localDateISO(),
      cruiseSlateRevision(slate),
      locale,
      category,
      city,
      venueSlug,
      when,
      includePast,
      keepDescription,
    );
    // Live hide is applied outside the data cache so a hide lands ASAP.
    const visible = await filterLiveHiddenEvents(events);
    // Re-apply scope + rematerialize outside the cache. Venue/city/category
    // must not leak if a cache entry was stored under the wrong key, and
    // occurrence dates can change without waiting for revalidate.
    return sortEventsForDisplay(
      attachEventImages(applyScopeFilters(visible, filter), locale),
      {
        recurringLast: true,
        oneTimeFirst: true,
        pinTodayOneOffs: Boolean(filter.category),
        discoveryMode: Boolean(filter.category),
        preferPrimaryCategory: filter.category,
      },
    );
  },
);

/** Server-side event list for SEO pages — fallbacks, community, and Firebase (no crawl). */
export async function getPublicEvents(
  filter: PublicEventsFilter,
): Promise<Event[]> {
  return getPublicEventsForRequest(
    filter.locale,
    filter.category ?? "",
    filter.city ?? "",
    filter.venueSlug ?? "",
    filter.when ?? "",
    filter.includePast ? "1" : "",
    filter.keepDescription ? "1" : "",
  );
}

/** Same visitor list as getPublicEvents, without Next data cache (CLI / scripts). */
export async function getPublicEventsUncached(
  filter: PublicEventsFilter,
): Promise<Event[]> {
  await ensureCruiseSlate();
  const events = await filterLiveHiddenEvents(await loadPublicEvents(filter));
  return sortEventsForDisplay(
    attachEventImages(applyScopeFilters(events, filter), filter.locale),
    {
      recurringLast: true,
      oneTimeFirst: true,
      pinTodayOneOffs: Boolean(filter.category),
      discoveryMode: Boolean(filter.category),
      preferPrimaryCategory: filter.category,
    },
  );
}
