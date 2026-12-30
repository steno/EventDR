import { NextRequest, NextResponse } from "next/server";
import { crawlEventListings } from "@/lib/crawl";
import { enrichCrawlResults } from "@/lib/enrich";
import {
  addToPool,
  getCacheKey,
  getCachedEvents,
  mergeWithFallback,
  setCachedEvents,
  getCachedDbEvents,
  setCachedDbEvents,
} from "@/lib/cache";
import { getFallbackEvents, getFallbackForCategory } from "@/lib/fallback-events";
import { getCommunityEvents } from "@/lib/community-store";
import { fetchApprovedEvents } from "@/lib/firebase/events";
import {
  attachCoords,
  attachVenueSlugs,
  filterByVenueSlug,
  normalizeEventCoordsList,
} from "@/lib/geo";
import { materializeEventDates } from "@/lib/event-dates";
import { sortEventsForDisplay } from "@/lib/event-sort";
import { isValidLocale } from "@/i18n/config";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import type { Event, EventCategory } from "@/lib/types";
import { CATEGORY_IDS } from "@/lib/categories";
import { eventMatchesCity, isCitySlug } from "@/lib/cities";
import { filterByTimeRange, type TimeRange } from "@/lib/filters";
import { eventInCategory } from "@/lib/categorize";
import { attachEventImages } from "@/lib/event-images";
import { attachTicketUrls } from "@/lib/event-tickets";
import { attachEventPhones } from "@/lib/event-phone";
import { applyCuratedEventPatches } from "@/lib/curated-events";
import { filterRemovedSeedEvents } from "@/lib/removed-seeds";
import { localizeEventsForDisplay } from "@/lib/localized-text";
import { slimEventsForList } from "@/lib/list-payload";
import { eventsApiHeaders } from "@/lib/http-cache";
import { attachSeedCreatedAt } from "@/lib/seed-created-at";
import {
  isCruiseCallEvent,
  mergeCruiseCallEvents,
} from "@/lib/cruise-call-events";
import { ensureCruiseSlate } from "@/lib/cruise-slate";
import { eventListingDedupeKey } from "@/lib/event-listing-dedupe";
import { filterLiveHiddenEvents } from "@/lib/live-hidden-events";

// Render at origin; Cache-Control below lets the CDN hold non-empty catalogs.
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const REGION_LABELS: Record<Locale, string> = {
  en: "North Coast, DR",
  es: "Costa Norte, RD",
  fr: "Côte Nord, RD",
};

function isValidCategory(value: string): value is EventCategory {
  return CATEGORY_IDS.includes(value as EventCategory);
}

function isValidWhen(value: string): value is Exclude<TimeRange, "all"> {
  return (
    value === "today" ||
    value === "tomorrow" ||
    value === "week" ||
    value === "weekend"
  );
}

function mergeUniqueEvents(base: Event[], extra: Event[]): Event[] {
  const seen = new Set(base.map((e) => e.id));
  const seenTitles = new Set(base.map(eventListingDedupeKey));
  const merged = [...base];
  for (const e of extra) {
    const titleKey = eventListingDedupeKey(e);
    if (!seen.has(e.id) && !seenTitles.has(titleKey)) {
      merged.push(e);
      seen.add(e.id);
      seenTitles.add(titleKey);
    }
  }
  return merged;
}

function mergeCommunityEvents(events: Event[], locale: Locale): Event[] {
  const community = getCommunityEvents();
  addToPool(locale, community);
  return mergeUniqueEvents(events, community);
}

function mergeDbEvents(events: Event[], dbEvents: Event[]): Event[] {
  // Seed catalog first — seed series bumps win over stale Firestore copies.
  return mergeUniqueEvents(events, dbEvents);
}

function sortEvents(events: Event[], category?: EventCategory): Event[] {
  return sortEventsForDisplay(events, {
    recurringLast: true,
    oneTimeFirst: true,
    pinTodayOneOffs: Boolean(category),
    discoveryMode: Boolean(category),
    preferPrimaryCategory: category,
  });
}

function listingHeaders(events: Event[], options?: { refresh?: boolean; error?: boolean }) {
  return eventsApiHeaders({
    refresh: options?.refresh,
    error: options?.error,
    empty: events.length === 0,
  });
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const categoryParam = searchParams.get("category");
  const category = categoryParam && isValidCategory(categoryParam)
    ? categoryParam
    : undefined;
  const venueSlug = searchParams.get("venue") ?? undefined;
  const cityParam = searchParams.get("city") ?? undefined;
  const city = cityParam && isCitySlug(cityParam) ? cityParam : undefined;
  const whenParam = searchParams.get("when") ?? undefined;
  const when = whenParam && isValidWhen(whenParam) ? whenParam : undefined;
  const includePast =
    searchParams.get("includePast") === "1" ||
    searchParams.get("includePast") === "true";
  const pastDaysRaw = searchParams.get("pastDays");
  const pastDaysParsed = pastDaysRaw != null ? Number(pastDaysRaw) : NaN;
  const pastHorizonDays =
    includePast &&
    Number.isFinite(pastDaysParsed) &&
    pastDaysParsed > 0
      ? Math.floor(pastDaysParsed)
      : undefined;
  const refresh = searchParams.get("refresh") === "true";
  const localeParam = searchParams.get("locale") ?? "en";
  const locale: Locale = isValidLocale(localeParam) ? localeParam : "en";
  const scopeKey = [
    when ? `when:${when}` : null,
    city ? `city:${city}` : null,
    venueSlug ? `venue:${venueSlug}` : null,
    includePast
      ? pastHorizonDays != null
        ? `past:${pastHorizonDays}`
        : "past:1"
      : null,
  ]
    .filter(Boolean)
    .join("|");
  const cacheKey = getCacheKey(locale, category, scopeKey || undefined);

  function applyScopeFilters(list: Event[]): Event[] {
    let result = attachVenueSlugs(filterRemovedSeedEvents(list));
    if (venueSlug) {
      result = filterByVenueSlug(result, venueSlug);
    }
    if (city) {
      result = result.filter((e) => eventMatchesCity(e, city));
    }
    if (category) {
      result = result.filter(
        (e) => !isCruiseCallEvent(e) && eventInCategory(e, category),
      );
    }
    return result;
  }

  function withoutCruiseCalls(list: Event[]): Event[] {
    return list.filter((event) => !isCruiseCallEvent(event));
  }

  function finalizeEvents(list: Event[]): Event[] {
    const withShips = mergeCruiseCallEvents(
      withoutCruiseCalls(list),
      locale,
      new Date(),
      {
        includePast,
      },
    );
    let events = materializeEventDates(applyScopeFilters(withShips), new Date(), {
      includePastOneOffs: includePast,
      pastHorizonDays,
    });
    events = attachCoords(events);
    if (when) {
      events = filterByTimeRange(events, when);
    }
    events = sortEvents(events, category);
    events = applyCuratedEventPatches(events);
    events = attachEventPhones(events);
    events = attachTicketUrls(events);
    events = attachEventImages(events, locale);
    events = attachSeedCreatedAt(events);
    return slimEventsForList(events);
  }

  try {
    await ensureCruiseSlate();
    if (!refresh) {
      const cached = getCachedEvents(cacheKey);
      if (cached?.length) {
        // Rematerialize on hit — in-memory entries can span midnight and would
        // otherwise keep yesterday's weekday occurrence as "Ended".
        // Live hide is applied after cache so unhide does not wait on TTL.
        const events = await filterLiveHiddenEvents(finalizeEvents(cached));
        return NextResponse.json(
          {
            events,
            source: "cache",
            region: REGION_LABELS[locale],
          },
          { headers: listingHeaders(events) },
        );
      }
    }

    // Check DB cache first (5-minute cache)
    const dbCacheKey = `db:${locale}:${category || "all"}:${city || ""}:${venueSlug || ""}`;
    let dbEvents = refresh ? [] : getCachedDbEvents(dbCacheKey) ?? [];
    
    if (dbEvents.length === 0) {
      dbEvents = normalizeEventCoordsList(
        await fetchApprovedEvents({ category, venueSlug, locale }),
      );
      dbEvents = localizeEventsForDisplay(dbEvents, locale);
      setCachedDbEvents(dbCacheKey, dbEvents);
    }

    const shouldCrawl = refresh;

    let crawlResults: Awaited<ReturnType<typeof crawlEventListings>> = [];
    let crawled: Event[] = [];

    if (shouldCrawl) {
      crawlResults = await crawlEventListings(category);
      if (crawlResults.length > 0) {
        crawled = await enrichCrawlResults(crawlResults, category, locale);
        addToPool(locale, crawled);
      }
    }

    let events = mergeWithFallback(crawled, category, locale);
    events = mergeDbEvents(events, dbEvents);
    events = mergeCommunityEvents(events, locale);

    if (events.length === 0) {
      events = category
        ? getFallbackForCategory(category, locale)
        : getFallbackEvents(locale);
    }

    const finalized = finalizeEvents(events);
    setCachedEvents(cacheKey, withoutCruiseCalls(finalized));
    const visible = await filterLiveHiddenEvents(finalized);

    const source =
      dbEvents.length > 0 && crawlResults.length > 0
        ? "live"
        : dbEvents.length > 0
          ? "database"
          : crawlResults.length > 0
            ? "live"
            : "fallback";

    return NextResponse.json(
      {
        events: visible,
        source,
        region: REGION_LABELS[locale],
        crawledAt: new Date().toISOString(),
        crawledSources: crawlResults.length,
        dbCount: dbEvents.length,
      },
      { headers: listingHeaders(visible, { refresh }) },
    );
  } catch (error) {
    console.error("Events API error:", error);
    const events = await filterLiveHiddenEvents(
      finalizeEvents(
        category
          ? getFallbackForCategory(category, locale)
          : getFallbackEvents(locale),
      ),
    );
    return NextResponse.json(
      {
        events,
        source: "fallback",
        region: REGION_LABELS[locale],
        error: getDictionary(locale).events.sourceFallback,
      },
      { headers: listingHeaders(events, { refresh, error: true }) },
    );
  }
}
