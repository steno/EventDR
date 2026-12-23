import { hasMapCoords, resolveEventCoords } from "@/lib/event-coords";
import { eventInCategory } from "@/lib/categorize";
import { haversineMeters } from "@/lib/distance";
import { getEventLiveStatus } from "@/lib/event-status";
import { filterByTimeRange, type TimeRange } from "@/lib/filters";
import type { Event, EventCategory, Venue } from "@/lib/types";
import { pinColorForCategory } from "@/lib/map-style";
import type { Locale } from "@/i18n/config";
import {
  CRUISE_PORTS,
  cruiseLoopPath,
  cruisePortsWithShipsToday,
  itinerariesForPort,
  type CruiseItineraryId,
  type CruisePortSlug,
} from "@/lib/cruise";
import { getSeedVenue } from "@/lib/venues-seed";
import { getVenueImageUrl } from "@/lib/venue-images";
import { isCruiseCallEvent } from "@/lib/cruise-call-events";

export type MapTimeFilter = Extract<TimeRange, "all" | "today" | "weekend">;

/** Compact map when-filter order (no tomorrow — keeps the chrome tight). */
export const MAP_TIME_FILTERS: MapTimeFilter[] = ["today", "weekend", "all"];

/** Venue deep-link pin when the place has no upcoming event pins. */
export const VENUE_ONLY_PIN_COLOR = "#ea580c";

/** Ready-made cruise loop pins on the North Coast map (sky, not event orange). */
export const LOOP_PIN_COLOR = "#0284c7";

export type MapLoopPinInfo = {
  id: CruiseItineraryId;
  port: CruisePortSlug;
  title: string;
  body: string;
  minutes: number;
  stopCount: number;
  href: string;
};

export type MapPin = {
  id: string;
  lat: number;
  lng: number;
  color: string;
  category: EventCategory;
  events: Event[];
  /** First event image for the pin thumbnail (if any). */
  thumbUrl?: string;
  /** Set when `?venue=` opens a place with no upcoming listings. */
  venueOnly?: { slug: string; name: string; city?: string };
  /** Ready-made cruise loop — sheet opens the loop overview, not an event. */
  loop?: MapLoopPinInfo;
  /**
   * Screen-space Marker offset `[x, y]` (px; negative = left / up) when several
   * venue pins share the same rounded GPS — keeps separate tips readable.
   */
  stackOffset?: [number, number];
  /** 0 = back of the visual stack; higher draws on top. */
  stackIndex?: number;
};

/** Stable id for a cruise loop pin on `/map`. */
export function loopPinId(id: CruiseItineraryId): string {
  return `loop:${id}`;
}

/** ~1.1 m at equator — used to detect shared GPS for visual fanning. */
function pinKey(lat: number, lng: number): string {
  return `${lat.toFixed(5)},${lng.toFixed(5)}`;
}

/**
 * Prefer venue slug so co-located businesses get separate pins.
 * Fall back to rounded lat/lng for events without a slug.
 */
function pinGroupKey(
  event: Pick<Event, "venueSlug">,
  coords: { lat: number; lng: number },
): string {
  const slug = event.venueSlug?.trim();
  if (slug) return `venue:${slug}`;
  return pinKey(coords.lat, coords.lng);
}

/** Horizontal step (px) between fanned tips at the same GPS. */
const STACK_STEP_X = 18;
/** Upward step (px) so the stack reads as cards, not a blob. */
const STACK_STEP_Y = 14;

/**
 * Fan markers that share rounded lat/lng so each venue stays its own pin.
 */
export function withVisualPinStacks(pins: MapPin[]): MapPin[] {
  const byCoord = new Map<string, MapPin[]>();
  for (const pin of pins) {
    const key = pinKey(pin.lat, pin.lng);
    const list = byCoord.get(key);
    if (list) list.push(pin);
    else byCoord.set(key, [pin]);
  }

  return pins.map((pin) => {
    const group = byCoord.get(pinKey(pin.lat, pin.lng));
    if (!group || group.length < 2) return pin;
    const sorted = [...group].sort((a, b) => a.id.localeCompare(b.id));
    const index = sorted.findIndex((p) => p.id === pin.id);
    const mid = (sorted.length - 1) / 2;
    return {
      ...pin,
      stackIndex: index,
      stackOffset: [
        Math.round((index - mid) * STACK_STEP_X),
        Math.round(-index * STACK_STEP_Y),
      ],
    };
  });
}

/** Events with usable map pins for the North Coast map screen. */
export function eventsWithMapPins(events: Event[]): Event[] {
  return events.filter((event) => {
    if (event.format === "digital") return false;
    if (isCruiseCallEvent(event)) return false;
    return hasMapCoords(resolveEventCoords(event));
  });
}

/**
 * Drop list-search fields the map UI never reads (pins + pin sheet).
 * Lineup stays so the pin card can show the bill without a page hop.
 * Keeps the RSC payload leaner on `/map`.
 */
export function slimEventsForMap(events: Event[]): Event[] {
  return events.map((event) => {
    if (!event.searchText && !event.participants) {
      return event;
    }
    const slim: Event = { ...event };
    delete slim.searchText;
    delete slim.participants;
    return slim;
  });
}

export function filterMapEvents(
  events: Event[],
  when: MapTimeFilter,
  category: EventCategory | "all",
  now: Date = new Date(),
): Event[] {
  let timed = filterByTimeRange(eventsWithMapPins(events), when, now);
  // Map “Today” = still worth going — drop closed-for-the-day / ended (museums at 11pm).
  if (when === "today") {
    timed = timed.filter((event) => {
      const status = getEventLiveStatus(event, now);
      return status !== "closedToday" && status !== "ended";
    });
  }
  if (category === "all") return timed;
  return timed.filter((event) => eventInCategory(event, category));
}

/**
 * When “See the area” deep-links a venue, pick the tightest when-filter that
 * still shows that venue’s upcoming pins. Default map chrome is “today”; without
 * this, tomorrow’s Halloween (etc.) opens an empty venue-only sheet.
 */
export function mapWhenForVenueDeepLink(
  events: Event[],
  venueSlug: string,
  now: Date = new Date(),
): MapTimeFilter {
  const slug = venueSlug.trim();
  if (!slug) return "today";
  const atVenue = events.filter((event) => event.venueSlug === slug);
  if (atVenue.length === 0) return "today";
  if (filterMapEvents(atVenue, "today", "all", now).length > 0) return "today";
  if (filterMapEvents(atVenue, "weekend", "all", now).length > 0) {
    return "weekend";
  }
  if (filterMapEvents(atVenue, "all", "all", now).length > 0) return "all";
  return "today";
}

/**
 * One pin per venue (or bare coordinate); stacks multiple events at that pin.
 * Distinct `venueSlug`s stay separate even when GPS rounds to the same spot —
 * {@link withVisualPinStacks} fans those markers so tips stay tappable.
 */
export function buildMapPins(events: Event[]): MapPin[] {
  const groups = new Map<string, MapPin>();

  for (const event of events) {
    const coords = resolveEventCoords(event);
    if (!coords) continue;
    const key = pinGroupKey(event, coords);
    const existing = groups.get(key);
    if (existing) {
      existing.events.push(event);
      if (!existing.thumbUrl) {
        const thumb = event.imageUrl?.trim();
        if (thumb) existing.thumbUrl = thumb;
      }
      continue;
    }
    const thumb = event.imageUrl?.trim();
    groups.set(key, {
      id: key,
      lat: coords.lat,
      lng: coords.lng,
      color: pinColorForCategory(event.category),
      category: event.category,
      events: [event],
      ...(thumb ? { thumbUrl: thumb } : {}),
    });
  }

  return withVisualPinStacks([...groups.values()]);
}

/** Stable id for a venue-only deep-link pin (no upcoming events). */
export function venueOnlyPinId(slug: string): string {
  return `venue:${slug}`;
}

export function buildVenueOnlyMapPin(
  venue: Pick<Venue, "slug" | "name" | "city" | "lat" | "lng">,
  thumbUrl?: string,
): MapPin {
  return {
    id: venueOnlyPinId(venue.slug),
    lat: venue.lat,
    lng: venue.lng,
    color: VENUE_ONLY_PIN_COLOR,
    category: "parties",
    events: [],
    ...(thumbUrl ? { thumbUrl } : {}),
    venueOnly: { slug: venue.slug, name: venue.name, city: venue.city },
  };
}

export type CruiseLoopPinCopy = Record<
  CruiseItineraryId,
  { title: string; body: string }
>;

/**
 * One pin per ready-made shore loop while ships are in — dropped on the first
 * stop with coordinates (port fallback). Empty when no MITUR call today.
 */
export function buildCruiseLoopMapPins(
  locale: Locale,
  loopCopy: CruiseLoopPinCopy,
  now: Date = new Date(),
): MapPin[] {
  const ports = cruisePortsWithShipsToday(now);
  if (ports.length === 0) return [];

  const pins: MapPin[] = [];
  for (const port of ports) {
    const portMeta = CRUISE_PORTS[port];
    for (const loop of itinerariesForPort(port)) {
      const copy = loopCopy[loop.id];
      if (!copy) continue;

      let lat = portMeta.lat;
      let lng = portMeta.lng;
      let thumbUrl: string | undefined;
      for (const slug of loop.stopSlugs) {
        const venue = getSeedVenue(slug);
        if (
          venue &&
          Number.isFinite(venue.lat) &&
          Number.isFinite(venue.lng)
        ) {
          lat = venue.lat;
          lng = venue.lng;
          thumbUrl = getVenueImageUrl(slug);
          break;
        }
      }

      pins.push({
        id: loopPinId(loop.id),
        lat,
        lng,
        color: LOOP_PIN_COLOR,
        category: "adventure",
        events: [],
        ...(thumbUrl ? { thumbUrl } : {}),
        loop: {
          id: loop.id,
          port,
          title: copy.title,
          body: copy.body,
          minutes: loop.typicalMinutes + loop.taxiMinutes,
          stopCount: loop.stopSlugs.length,
          href: cruiseLoopPath(locale, port, loop.id),
        },
      });
    }
  }
  return pins;
}

export const SHIP_PIN_COLOR = "#0369a1";

/** Stable id for a generated cruise-call pin on `/map`. */
export function shipPinId(eventId: string): string {
  return `ship:${eventId}`;
}

/**
 * One pin per ship in port today, dropped on the terminal (not the village
 * venue GPS) so pier calls stay tappable beside loop pins.
 */
export function buildCruiseCallMapPins(
  events: Event[],
  now: Date = new Date(),
): MapPin[] {
  const pins: MapPin[] = [];
  for (const event of events) {
    if (!isCruiseCallEvent(event)) continue;
    const status = getEventLiveStatus(event, now);
    if (status === "closedToday" || status === "ended") continue;
    const port =
      event.venueSlug === "amber-cove" || event.venueSlug === "taino-bay"
        ? event.venueSlug
        : null;
    if (!port) continue;
    const meta = CRUISE_PORTS[port];
    const thumb = event.imageUrl?.trim();
    pins.push({
      id: shipPinId(event.id),
      lat: meta.lat,
      lng: meta.lng,
      color: SHIP_PIN_COLOR,
      category: event.category,
      events: [event],
      ...(thumb ? { thumbUrl: thumb } : {}),
    });
  }
  return pins;
}

/**
 * When “See the area” deep-links a venue with no upcoming event pin, append a
 * venue marker so the map still shows a tip at the place (not a blank fly-to).
 * Does not steal a nearby neighbor’s pin in dense complexes (e.g. Costa Dorada).
 */
export function withVenueDeepLinkPin(
  pins: MapPin[],
  venue: Pick<Venue, "slug" | "name" | "city" | "lat" | "lng"> | null | undefined,
  thumbUrl?: string,
): MapPin[] {
  if (!venue || !hasMapCoords(venue)) return pins;
  const slug = venue.slug;
  if (
    pins.some(
      (pin) =>
        pin.venueOnly?.slug === slug ||
        pin.events.some((event) => event.venueSlug === slug),
    )
  ) {
    return pins;
  }
  return withVisualPinStacks([...pins, buildVenueOnlyMapPin(venue, thumbUrl)]);
}

/** Max hop on card-close “swing next”; farther pins zoom back to overview. */
export const SWING_NEXT_MAX_METERS = 1_000;

/**
 * Nearest other pin by ground distance (for card-close “swing next”).
 * Pass `excludeIds` to skip already-visited pins in a browse chain; when every
 * other pin is excluded, falls back to the nearest among all others.
 * Pins beyond `maxMeters` are ignored (returns null → zoom out).
 */
export function nearestMapPin(
  pins: MapPin[],
  fromId: string,
  excludeIds: Iterable<string> = [],
  maxMeters: number = SWING_NEXT_MAX_METERS,
): MapPin | null {
  const from = pins.find((pin) => pin.id === fromId);
  if (!from || pins.length < 2) return null;

  const excluded = new Set(excludeIds);
  excluded.add(fromId);

  const pickNearest = (candidates: MapPin[]): MapPin | null => {
    let best: MapPin | null = null;
    let bestMeters = Infinity;
    for (const pin of candidates) {
      const meters = haversineMeters(
        { lat: from.lat, lng: from.lng },
        { lat: pin.lat, lng: pin.lng },
      );
      if (meters > maxMeters) continue;
      if (meters < bestMeters) {
        bestMeters = meters;
        best = pin;
      }
    }
    return best;
  };

  const unvisited = pins.filter((pin) => !excluded.has(pin.id));
  if (unvisited.length > 0) return pickNearest(unvisited);

  return pickNearest(pins.filter((pin) => pin.id !== fromId));
}

/** West → east along the North Coast; ties break south → north, then id. */
export function compareMapPinsWestToEast(a: MapPin, b: MapPin): number {
  return a.lng - b.lng || a.lat - b.lat || a.id.localeCompare(b.id);
}

/**
 * Closest pin in one coastal direction from `fromId`.
 * `1` = next pin to the east, `-1` = previous pin to the west.
 * Wraps at the ends so prev/next can keep browsing.
 */
export function adjacentMapPin(
  pins: MapPin[],
  fromId: string,
  direction: -1 | 1,
): MapPin | null {
  if (pins.length < 2) return null;
  const ordered = [...pins].sort(compareMapPinsWestToEast);
  const index = ordered.findIndex((pin) => pin.id === fromId);
  if (index < 0) return null;
  const nextIndex = (index + direction + ordered.length) % ordered.length;
  return ordered[nextIndex] ?? null;
}
