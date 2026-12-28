import { cache } from "react";
import { unstable_cache } from "next/cache";
import type { Locale } from "@/i18n/config";
import type { Event } from "./types";
import { getFallbackEventById } from "./fallback-events";
import { getCommunityEvents } from "./community-store";
import { fetchEventById, fetchEventsByIds } from "./firebase/events";
import { attachVenueSlugs, normalizeEventCoords } from "./geo";
import { applyCuratedEventPatches } from "./curated-events";
import { attachEventImages } from "./event-images";
import { withAdmissionMetadata } from "./event-tickets";
import { attachEventPhones } from "./event-phone";
import { filterRemovedSeedEvents } from "./removed-seeds";
import { localizeEventsForDisplay } from "./localized-text";
import { localDateISO, materializeEventDates } from "./event-dates";
import { withResolvedCategories } from "./categorize";
import { EVENT_REVALIDATE_SECONDS } from "./http-cache";
import { eventIsPubliclyVisible } from "./live-hidden-events";
import { cruiseCallEventById, isCruiseCallEventId } from "./cruise-call-events";
import { ensureCruiseSlate } from "./cruise-slate";

function finalizeEvent(event: Event, locale: Locale): Event | null {
  let [result] = attachVenueSlugs([event]);
  // Curated patches may update localized copy — resolve locale after merging.
  [result] = applyCuratedEventPatches([result]);
  [result] = localizeEventsForDisplay([result], locale);
  result = normalizeEventCoords(result);
  [result] = attachEventPhones([result]);
  result = withAdmissionMetadata(result);
  [result] = attachEventImages([result], locale);

  const kept = filterRemovedSeedEvents([result]);
  if (kept.length === 0) return null;
  result = kept[0];

  // Recurring events get the next occurrence; one-offs keep their date even if past.
  if (result.recurrence) {
    const materialized = materializeEventDates([result]);
    if (materialized.length === 0) return null;
    result = materialized[0];
  }

  return withResolvedCategories(result);
}

async function loadEventById(
  id: string,
  locale: Locale,
): Promise<Event | null> {
  const fallback = getFallbackEventById(id, locale);
  const seed = fallback ? finalizeEvent(fallback, locale) : null;

  try {
    const dbEvent = await fetchEventById(id);
    if (dbEvent) {
      const fromDb = finalizeEvent(dbEvent, locale);
      // A stale ingest one-off / ended series must not hide a live seed.
      if (seed?.recurrence && !fromDb?.recurrence) return seed;
      if (fromDb) return fromDb;
    }
  } catch (error) {
    console.error("getEventById: database lookup failed, using fallback:", id, error);
  }

  if (seed) return seed;

  const community = getCommunityEvents().find((e) => e.id === id);
  if (community) return finalizeEvent(community, locale);

  return null;
}

const getCachedEventById = unstable_cache(
  async (id: string, locale: Locale, _dayKey: string) => loadEventById(id, locale),
  ["event-by-id-v12"],
  { revalidate: EVENT_REVALIDATE_SECONDS, tags: ["events"] },
);

const getEventByIdForRequest = cache(
  async (id: string, locale: Locale): Promise<Event | null> => {
    if (!(await eventIsPubliclyVisible(id))) return null;
    await ensureCruiseSlate();
    if (isCruiseCallEventId(id)) {
      const cruiseCall = cruiseCallEventById(id, locale);
      return cruiseCall ? finalizeEvent(cruiseCall, locale) : null;
    }
    const event = await getCachedEventById(id, locale, localDateISO());
    if (!event) return null;
    // Re-apply curated patches + heroes outside the cache so venue/copy/image
    // bumps show without waiting for EVENT_REVALIDATE_SECONDS.
    const [patched] = applyCuratedEventPatches([event]);
    const [localized] = localizeEventsForDisplay([patched], locale);
    const [withPhone] = attachEventPhones([localized]);
    const withAdmission = withAdmissionMetadata(withPhone);
    const [withImage] = attachEventImages([withAdmission], locale);
    if (!withImage.recurrence) return withImage;
    // Refresh occurrence date outside the data cache (same day-boundary issue as lists).
    const [materialized] = materializeEventDates([withImage]);
    return materialized ?? null;
  },
);

export async function getEventById(
  id: string,
  locale: Locale,
): Promise<Event | null> {
  return getEventByIdForRequest(id, locale);
}

/**
 * Moderator preview — loads pending/rejected/approved by id (uncached).
 * Public getEventById still hides non-approved Firebase rows.
 */
export async function getModeratorEventById(
  id: string,
  locale: Locale,
): Promise<Event | null> {
  const trimmed = id.trim();
  if (!trimmed) return null;
  const rows = await fetchEventsByIds([trimmed]);
  if (rows.length === 0) return null;
  return finalizeEvent(rows[0], locale);
}
