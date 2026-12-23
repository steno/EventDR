import type { Locale } from "@/i18n/config";
import { eventMatchesCity } from "@/lib/cities";
import {
  driveMinutesFromMeters,
  haversineMeters,
  walkMinutesFromMeters,
} from "@/lib/distance";
import { resolveEventCoords } from "@/lib/event-coords";
import {
  APP_TIMEZONE,
  localDateISO,
  weekdayFromISO,
} from "@/lib/event-dates";
import { venueDetailPath } from "@/lib/event-navigation";
import {
  happensOnLocalDate,
  isEventActiveToday,
  parseEventTimeWindow,
} from "@/lib/event-status";
import type { Event, EventCategory, Venue } from "@/lib/types";
import { getVenueImageUrl } from "@/lib/venue-images";
import { getVenueStreetAddress } from "@/lib/venue-street-address";
import { getPocketForEvent, type WalkablePocketSlug } from "@/lib/walkable-pockets";

export type CruisePortSlug = "taino-bay" | "amber-cove";

export type CruiseFit =
  | "walk"
  | "short-taxi"
  | "tight"
  | "too-far"
  | "too-late"
  | "too-long"
  | "too-late-night"
  | "ship-excursion";

export type CruisePort = {
  slug: CruisePortSlug;
  lat: number;
  lng: number;
  /** Typical last-call onto the ship (minutes from midnight). */
  defaultAllAboardMinutes: number;
  /** Minutes before all-aboard to be at the terminal. */
  leaveBufferMinutes: number;
  walkablePockets: readonly WalkablePocketSlug[];
  /** Ship-at-port photo for the cruise card (no query string — next/image). */
  imageSrc: string;
};

/** Taino Bay sits beside Fortaleza; Amber Cove is the Maimón private port. */
export const CRUISE_PORTS: Record<CruisePortSlug, CruisePort> = {
  "taino-bay": {
    slug: "taino-bay",
    lat: 19.8054,
    lng: -70.6965,
    defaultAllAboardMinutes: 16 * 60 + 30,
    leaveBufferMinutes: 75,
    walkablePockets: ["malecon-pp"],
    imageSrc: "/cruise/taino-bay.jpg",
  },
  "amber-cove": {
    slug: "amber-cove",
    lat: 19.8278,
    lng: -70.7417,
    defaultAllAboardMinutes: 16 * 60 + 30,
    leaveBufferMinutes: 90,
    walkablePockets: ["cofresi-beach"],
    imageSrc: "/cruise/amber-cove.jpg",
  },
};

export const CRUISE_PORT_SLUGS: CruisePortSlug[] = ["taino-bay", "amber-cove"];

/**
 * All-aboard choices for Taino Bay + Amber Cove.
 * Published sail times at both ports cluster from ~14:30–19:00 (Celebrity Beyond
 * ~14:30, NCL Luna ~15:00/18:00, Prima ~16:00, Disney Destiny ~16:15, MSC/Carnival
 * ~17:00, Dream ~17:15, Vista/Princess ~18:00–18:30, Virgin/Getaway ~19:00).
 * All-aboard is usually 30 minutes before sail — so this list spans 13:00–18:30.
 * Quarter-hour steps cover Disney :15 sails as well as half-hour cruise cards.
 */
export const ALL_ABOARD_PRESETS = [
  13 * 60,
  13 * 60 + 15,
  13 * 60 + 30,
  13 * 60 + 45,
  14 * 60,
  14 * 60 + 15,
  14 * 60 + 30,
  14 * 60 + 45,
  15 * 60,
  15 * 60 + 15,
  15 * 60 + 30,
  15 * 60 + 45,
  16 * 60,
  16 * 60 + 15,
  16 * 60 + 30,
  16 * 60 + 45,
  17 * 60,
  17 * 60 + 15,
  17 * 60 + 30,
  17 * 60 + 45,
  18 * 60,
  18 * 60 + 15,
  18 * 60 + 30,
] as const;

export const DEFAULT_ALL_ABOARD_MINUTES = CRUISE_PORTS["taino-bay"].defaultAllAboardMinutes;

/**
 * Recurring Puerto Plata calls (fallback when no dated MITUR month is loaded).
 * All-aboard is sail − 30 min — the usual cruise-card gap; leave buffers still
 * pad the walk/taxi back to the pier. Weekdays are 0=Sun … 6=Sat in
 * America/Santo_Domingo. Prefer {@link DATED_CRUISE_CALLS} for months we have
 * an official Amber Cove / Taino Bay calendar.
 */
export type TypicalCruiseCall = {
  id: string;
  port: CruisePortSlug;
  weekdays: readonly number[];
  ship: string;
  sailMinutes: number;
  allAboardMinutes: number;
  /** Local dock time when the dated calendar has it. */
  arriveMinutes?: number;
};

/** Official MITUR / port calendar row for a specific local date. */
export type DatedCruiseCall = {
  id: string;
  date: string;
  port: CruisePortSlug;
  ship: string;
  arriveMinutes: number;
  sailMinutes: number;
  allAboardMinutes: number;
};

const AA = (sailHour: number, sailMin = 0) => sailHour * 60 + sailMin - 30;
const CLOCK = (hour: number, min = 0) => hour * 60 + min;

function datedCall(
  date: string,
  port: CruisePortSlug,
  ship: string,
  arriveH: number,
  arriveM: number,
  sailH: number,
  sailM = 0,
): DatedCruiseCall {
  const sailMinutes = CLOCK(sailH, sailM);
  const slug = ship
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return {
    id: `${port}-${date}-${slug}`,
    date,
    port,
    ship,
    arriveMinutes: CLOCK(arriveH, arriveM),
    sailMinutes,
    allAboardMinutes: sailMinutes - 30,
  };
}

/**
 * Bundled MITUR Puerto Plata calendars — Amber Cove (green) + Taino Bay (blue).
 * Oct 2026: 38 ships (18 Amber / 20 Taino). Oct 8 is Caribbean Princess at
 * Amber Cove only — no Disney Dream that day; next Disney call is Destiny at
 * Taino Bay on 22 Oct. Nov 2026: 60 ships (26 Amber / 34 Taino). Dec 2026:
 * 76 ships (34 Amber / 42 Taino). Subject to change. Live months can replace
 * this seed at request time — see {@link applyCruiseSlate} / `cruise-slate.ts`.
 */
export const DATED_CRUISE_CALLS: readonly DatedCruiseCall[] = [
  // —— October 2026 ——
  // Week of Oct 1
  datedCall("2026-10-01", "amber-cove", "Caribbean Princess", 8, 0, 17),
  datedCall("2026-10-01", "taino-bay", "Norwegian Luna", 10, 0, 18),
  // Week of Oct 4
  datedCall("2026-10-05", "taino-bay", "Norwegian Luna", 7, 0, 15),
  datedCall("2026-10-05", "taino-bay", "MSC World America", 9, 0, 17),
  datedCall("2026-10-06", "amber-cove", "Carnival Mardi Gras", 8, 0, 17),
  datedCall("2026-10-06", "taino-bay", "Disney Dream", 7, 45, 17, 15),
  datedCall("2026-10-06", "taino-bay", "Norwegian Prima", 9, 0, 16),
  datedCall("2026-10-08", "amber-cove", "Caribbean Princess", 9, 30, 18),
  // Week of Oct 11
  datedCall("2026-10-12", "taino-bay", "Norwegian Luna", 7, 0, 15),
  datedCall("2026-10-13", "amber-cove", "Regal Princess", 8, 0, 18),
  datedCall("2026-10-13", "amber-cove", "Carnival Vista", 10, 30, 18, 30),
  datedCall("2026-10-13", "taino-bay", "Celebrity Beyond", 8, 0, 14, 30),
  datedCall("2026-10-13", "taino-bay", "Adventure of the Seas", 8, 0, 17),
  datedCall("2026-10-14", "amber-cove", "Carnival Magic", 8, 0, 17),
  datedCall("2026-10-14", "amber-cove", "Carnival Mardi Gras", 8, 0, 17),
  datedCall("2026-10-14", "taino-bay", "Resilient Lady", 10, 0, 19),
  datedCall("2026-10-15", "amber-cove", "Caribbean Princess", 8, 0, 17),
  datedCall("2026-10-15", "amber-cove", "Carnival Celebration", 8, 0, 17),
  datedCall("2026-10-15", "taino-bay", "Norwegian Luna", 10, 0, 18),
  // Week of Oct 18
  datedCall("2026-10-19", "taino-bay", "Norwegian Luna", 7, 0, 15),
  datedCall("2026-10-19", "taino-bay", "MSC World America", 9, 0, 17),
  datedCall("2026-10-20", "taino-bay", "Norwegian Prima", 9, 0, 16),
  datedCall("2026-10-21", "amber-cove", "Regal Princess", 8, 0, 18),
  datedCall("2026-10-22", "amber-cove", "Carnival Vista", 9, 0, 18),
  datedCall("2026-10-22", "amber-cove", "Carnival Celebration", 10, 0, 18),
  datedCall("2026-10-22", "taino-bay", "Disney Destiny", 7, 45, 16, 15),
  // Week of Oct 25
  datedCall("2026-10-26", "amber-cove", "Caribbean Princess", 9, 0, 18),
  datedCall("2026-10-26", "taino-bay", "Norwegian Luna", 7, 0, 15),
  datedCall("2026-10-27", "amber-cove", "Eurodam", 8, 0, 17),
  datedCall("2026-10-27", "amber-cove", "Carnival Vista", 10, 30, 18, 30),
  datedCall("2026-10-27", "taino-bay", "Celebrity Beyond", 8, 0, 14, 30),
  datedCall("2026-10-28", "amber-cove", "Carnival Magic", 8, 0, 17),
  datedCall("2026-10-28", "amber-cove", "Carnival Mardi Gras", 8, 0, 17),
  datedCall("2026-10-28", "taino-bay", "Resilient Lady", 10, 0, 19),
  datedCall("2026-10-29", "amber-cove", "Carnival Celebration", 8, 0, 17),
  datedCall("2026-10-30", "taino-bay", "Allure of the Seas", 9, 30, 17),
  datedCall("2026-10-30", "taino-bay", "Norwegian Getaway", 10, 30, 19),
  datedCall("2026-10-31", "taino-bay", "Oasis of the Seas", 9, 0, 15),

  // —— November 2026 (MITUR — 60 ships: 26 Amber / 34 Taino) ——
  // Week of Nov 1
  datedCall("2026-11-01", "amber-cove", "Coral Princess", 7, 0, 16),
  datedCall("2026-11-02", "taino-bay", "Norwegian Luna", 7, 0, 16),
  datedCall("2026-11-02", "taino-bay", "MSC World America", 9, 0, 17),
  datedCall("2026-11-03", "amber-cove", "Carnival Mardi Gras", 8, 0, 17),
  datedCall("2026-11-03", "amber-cove", "Star Princess", 9, 0, 18),
  datedCall("2026-11-03", "taino-bay", "Norwegian Prima", 9, 0, 16),
  datedCall("2026-11-05", "amber-cove", "Carnival Sunshine", 7, 0, 16),
  datedCall("2026-11-05", "amber-cove", "Regal Princess", 9, 30, 18),
  datedCall("2026-11-06", "taino-bay", "Independence of the Seas", 7, 0, 16),
  // Week of Nov 8
  datedCall("2026-11-08", "taino-bay", "Norwegian Getaway", 10, 30, 19),
  datedCall("2026-11-09", "taino-bay", "Celebrity Apex", 9, 30, 16),
  datedCall("2026-11-10", "amber-cove", "Carnival Conquest", 9, 0, 18),
  datedCall("2026-11-10", "amber-cove", "Carnival Vista", 9, 30, 18, 30),
  datedCall("2026-11-10", "taino-bay", "Norwegian Aqua", 7, 0, 15),
  datedCall("2026-11-10", "taino-bay", "Resilient Lady", 10, 0, 19),
  datedCall("2026-11-11", "amber-cove", "Carnival Magic", 8, 0, 17),
  datedCall("2026-11-11", "amber-cove", "Carnival Mardi Gras", 8, 0, 17),
  datedCall("2026-11-11", "taino-bay", "MSC Explora III", 9, 0, 16),
  datedCall("2026-11-12", "amber-cove", "Eurodam", 8, 0, 17),
  datedCall("2026-11-12", "amber-cove", "Carnival Pride", 8, 0, 16),
  datedCall("2026-11-12", "taino-bay", "Norwegian Bliss", 11, 0, 19),
  datedCall("2026-11-13", "taino-bay", "Norwegian Getaway", 10, 30, 19),
  datedCall("2026-11-13", "taino-bay", "Celebrity Xcel", 11, 30, 18),
  datedCall("2026-11-14", "taino-bay", "Norwegian Prima", 9, 0, 16),
  // Week of Nov 15
  datedCall("2026-11-15", "amber-cove", "Carnival Miracle", 8, 0, 16),
  datedCall("2026-11-15", "taino-bay", "Norwegian Escape", 9, 0, 16),
  datedCall("2026-11-16", "amber-cove", "Seabourn Ovation", 8, 0, 17),
  datedCall("2026-11-16", "taino-bay", "MSC World America", 9, 0, 17),
  datedCall("2026-11-17", "amber-cove", "Star Princess", 9, 0, 18),
  datedCall("2026-11-17", "taino-bay", "Norwegian Aqua", 7, 0, 15),
  datedCall("2026-11-17", "taino-bay", "Disney Dream", 7, 45, 17, 15),
  datedCall("2026-11-18", "amber-cove", "Carnival Celebration", 8, 0, 17),
  datedCall("2026-11-19", "amber-cove", "Carnival Sunshine", 7, 0, 16),
  datedCall("2026-11-19", "amber-cove", "Carnival Vista", 9, 0, 18),
  datedCall("2026-11-20", "taino-bay", "MSC Explora", 9, 0, 17),
  datedCall("2026-11-20", "taino-bay", "MSC Poesia", 9, 0, 18),
  datedCall("2026-11-21", "taino-bay", "Norwegian Getaway", 7, 0, 14, 30),
  // Week of Nov 22
  datedCall("2026-11-22", "taino-bay", "Norwegian Escape", 9, 0, 16),
  datedCall("2026-11-22", "taino-bay", "Norwegian Insignia", 7, 0, 15),
  datedCall("2026-11-23", "amber-cove", "Sky Princess", 7, 0, 15),
  datedCall("2026-11-23", "taino-bay", "Celebrity Apex", 9, 30, 16),
  datedCall("2026-11-24", "amber-cove", "Eurodam", 8, 0, 17),
  datedCall("2026-11-24", "amber-cove", "Carnival Vista", 10, 30, 18, 30),
  datedCall("2026-11-24", "taino-bay", "Norwegian Aqua", 7, 0, 15),
  datedCall("2026-11-24", "taino-bay", "Celebrity Beyond", 9, 0, 19),
  datedCall("2026-11-24", "taino-bay", "Resilient Lady", 9, 0, 19),
  datedCall("2026-11-25", "amber-cove", "Carnival Magic", 8, 0, 17),
  datedCall("2026-11-25", "amber-cove", "Carnival Mardi Gras", 8, 0, 17),
  datedCall("2026-11-25", "taino-bay", "MSC Grandiosa", 8, 0, 17),
  datedCall("2026-11-25", "amber-cove", "Ritz Ilma", 8, 0, 18),
  datedCall("2026-11-26", "amber-cove", "Carnival Celebration", 10, 0, 18),
  datedCall("2026-11-26", "taino-bay", "Harmony of the Seas", 8, 30, 15),
  datedCall("2026-11-26", "taino-bay", "Norwegian Jewel", 7, 0, 16),
  datedCall("2026-11-27", "taino-bay", "MSC Meraviglia", 8, 0, 18),
  datedCall("2026-11-27", "amber-cove", "Sun Princess", 8, 0, 16),
  datedCall("2026-11-27", "taino-bay", "Allure of the Seas", 11, 30, 18),
  datedCall("2026-11-28", "amber-cove", "Island Princess", 7, 0, 14),
  // Week of Nov 29
  datedCall("2026-11-29", "taino-bay", "Norwegian Escape", 9, 0, 16),
  datedCall("2026-11-30", "taino-bay", "Explorer of the Seas", 7, 0, 16),
  datedCall("2026-11-30", "taino-bay", "MSC World America", 9, 0, 17),

  // —— December 2026 (APORDOM 42 Taino / 34 Amber; Amber times from the
  // Amber Cove port slate; Taino times from published port calls). Subject
  // to change. Crystal Symphony is Samaná, not Puerto Plata. ——
  datedCall("2026-12-01", "taino-bay", "Celebrity Beyond", 7, 0, 15),
  datedCall("2026-12-01", "taino-bay", "Norwegian Aqua", 7, 0, 15),
  datedCall("2026-12-01", "amber-cove", "Star Princess", 8, 0, 16, 30),
  datedCall("2026-12-01", "amber-cove", "Zuiderdam", 8, 0, 17),
  datedCall("2026-12-02", "amber-cove", "Carnival Mardi Gras", 8, 0, 17),
  datedCall("2026-12-02", "taino-bay", "Norwegian Bliss", 11, 0, 19),
  datedCall("2026-12-03", "amber-cove", "Carnival Sunshine", 7, 0, 16),
  datedCall("2026-12-03", "taino-bay", "Adventure of the Seas", 8, 0, 18),
  datedCall("2026-12-03", "amber-cove", "Regal Princess", 9, 30, 18),
  datedCall("2026-12-04", "amber-cove", "Sky Princess", 10, 0, 18),
  datedCall("2026-12-04", "taino-bay", "Independence of the Seas", 11, 0, 18),
  datedCall("2026-12-05", "taino-bay", "Norwegian Pearl", 7, 0, 15),
  datedCall("2026-12-05", "amber-cove", "Britannia", 7, 0, 18),
  datedCall("2026-12-06", "taino-bay", "Norwegian Escape", 9, 0, 16),
  datedCall("2026-12-07", "taino-bay", "Celebrity Apex", 9, 30, 16),
  datedCall("2026-12-07", "taino-bay", "Brilliant Lady", 10, 0, 19),
  datedCall("2026-12-08", "taino-bay", "Norwegian Aqua", 7, 0, 15),
  datedCall("2026-12-08", "taino-bay", "Oceania Marina", 10, 0, 16),
  datedCall("2026-12-08", "amber-cove", "Carnival Vista", 10, 30, 18, 30),
  datedCall("2026-12-09", "taino-bay", "MSC Grandiosa", 8, 0, 17),
  datedCall("2026-12-09", "amber-cove", "Carnival Mardi Gras", 8, 0, 17),
  datedCall("2026-12-09", "amber-cove", "Regal Princess", 9, 0, 17),
  datedCall("2026-12-10", "amber-cove", "Carnival Celebration", 8, 0, 17),
  datedCall("2026-12-10", "amber-cove", "Sky Princess", 10, 0, 18),
  datedCall("2026-12-10", "taino-bay", "Resilient Lady", 10, 0, 18),
  datedCall("2026-12-11", "amber-cove", "Sun Princess", 8, 0, 16),
  datedCall("2026-12-11", "amber-cove", "MSC Meraviglia", 8, 0, 18),
  datedCall("2026-12-11", "taino-bay", "Norwegian Pearl", 11, 0, 18),
  datedCall("2026-12-11", "taino-bay", "Allure of the Seas", 11, 30, 18),
  datedCall("2026-12-13", "taino-bay", "Norwegian Escape", 9, 0, 16),
  datedCall("2026-12-13", "taino-bay", "Jewel of the Seas", 11, 59, 19),
  datedCall("2026-12-14", "amber-cove", "Regal Princess", 9, 0, 17),
  datedCall("2026-12-14", "taino-bay", "MSC World America", 9, 0, 17),
  datedCall("2026-12-14", "amber-cove", "Carnival Vista", 10, 30, 18, 30),
  datedCall("2026-12-14", "taino-bay", "Norwegian Bliss", 11, 0, 19),
  datedCall("2026-12-15", "taino-bay", "Norwegian Aqua", 7, 0, 15),
  datedCall("2026-12-15", "taino-bay", "Celebrity Beyond", 7, 0, 15),
  datedCall("2026-12-15", "amber-cove", "Carnival Magic", 8, 0, 17),
  datedCall("2026-12-15", "amber-cove", "Star Princess", 8, 0, 18),
  datedCall("2026-12-16", "amber-cove", "Eurodam", 8, 0, 17),
  datedCall("2026-12-16", "taino-bay", "Norwegian Getaway", 9, 0, 17),
  datedCall("2026-12-17", "amber-cove", "Sky Princess", 7, 0, 15),
  datedCall("2026-12-20", "amber-cove", "Enchanted Princess", 7, 0, 15),
  datedCall("2026-12-21", "amber-cove", "Zuiderdam", 9, 0, 18),
  datedCall("2026-12-21", "taino-bay", "Celebrity Apex", 9, 30, 16),
  datedCall("2026-12-21", "taino-bay", "Resilient Lady", 10, 0, 18),
  datedCall("2026-12-22", "taino-bay", "Norwegian Aqua", 7, 0, 15),
  datedCall("2026-12-22", "amber-cove", "Carnival Mardi Gras", 8, 0, 17),
  datedCall("2026-12-22", "taino-bay", "Allure of the Seas", 8, 0, 17),
  datedCall("2026-12-23", "amber-cove", "Carnival Sunshine", 7, 0, 16),
  datedCall("2026-12-23", "amber-cove", "Carnival Celebration", 8, 0, 17),
  datedCall("2026-12-23", "taino-bay", "MSC Grandiosa", 8, 0, 17),
  datedCall("2026-12-24", "amber-cove", "Nieuw Amsterdam", 8, 0, 17),
  datedCall("2026-12-24", "amber-cove", "Sky Princess", 10, 0, 18),
  datedCall("2026-12-24", "taino-bay", "Norwegian Getaway", 11, 0, 19),
  datedCall("2026-12-25", "taino-bay", "Norwegian Escape", 9, 0, 16),
  datedCall("2026-12-25", "amber-cove", "MSC Meraviglia", 8, 0, 18),
  datedCall("2026-12-25", "taino-bay", "Celebrity Xcel", 11, 59, 18),
  datedCall("2026-12-26", "taino-bay", "MSC Seaside", 9, 0, 17),
  datedCall("2026-12-26", "taino-bay", "Norwegian Bliss", 11, 0, 19),
  datedCall("2026-12-28", "taino-bay", "Mein Schiff 5", 8, 0, 18),
  datedCall("2026-12-28", "taino-bay", "MSC World America", 9, 0, 17),
  datedCall("2026-12-28", "amber-cove", "Regal Princess", 10, 0, 17),
  datedCall("2026-12-29", "taino-bay", "Norwegian Aqua", 7, 0, 15),
  datedCall("2026-12-29", "amber-cove", "Carnival Sunshine", 7, 0, 16),
  datedCall("2026-12-29", "amber-cove", "Star Princess", 8, 0, 16, 30),
  datedCall("2026-12-29", "taino-bay", "Explora I", 8, 0, 17),
  datedCall("2026-12-29", "taino-bay", "Allure of the Seas", 9, 0, 16),
  datedCall("2026-12-30", "amber-cove", "Enchanted Princess", 7, 0, 15),
  datedCall("2026-12-30", "taino-bay", "Celebrity Reflection", 7, 0, 15),
  datedCall("2026-12-30", "taino-bay", "MSC Seashore", 8, 0, 18),
  datedCall("2026-12-30", "amber-cove", "Carnival Mardi Gras", 8, 0, 17),
  datedCall("2026-12-31", "taino-bay", "Norwegian Pearl", 7, 0, 15),
  datedCall("2026-12-31", "taino-bay", "Brilliance of the Seas", 7, 0, 16),
  datedCall("2026-12-31", "amber-cove", "Nieuw Statendam", 8, 0, 16),
  datedCall("2026-12-31", "taino-bay", "Costa Fascinosa", 8, 0, 18),
];

/** YYYY-MM prefixes with an official dated calendar in the bundled seed. */
export const BUNDLED_DATED_CRUISE_MONTHS = [
  "2026-10",
  "2026-11",
  "2026-12",
] as const;

const BUNDLED_DATED_CRUISE_MONTH_SET = new Set<string>(
  BUNDLED_DATED_CRUISE_MONTHS,
);

/** Live slate applied for this process / browser tab. Null = bundled seed. */
let runtimeDatedCruiseCalls: readonly DatedCruiseCall[] | null = null;
let runtimeDatedCruiseMonths: ReadonlySet<string> | null = null;

export type CruiseSlateSource = "bundled" | "file" | "firestore";

export type CruiseSlate = {
  months: readonly string[];
  calls: readonly DatedCruiseCall[];
  updatedAt: string;
  source: CruiseSlateSource;
};

export function bundledCruiseSlate(): CruiseSlate {
  return {
    months: [...BUNDLED_DATED_CRUISE_MONTHS],
    calls: DATED_CRUISE_CALLS,
    updatedAt: "bundled",
    source: "bundled",
  };
}

/**
 * Point schedule lookups at a request-time slate.
 * Pass null to fall back to the bundled seed (tests, empty store).
 */
export function applyCruiseSlate(
  slate: Pick<CruiseSlate, "months" | "calls"> | null,
): void {
  if (!slate) {
    runtimeDatedCruiseCalls = null;
    runtimeDatedCruiseMonths = null;
    return;
  }
  runtimeDatedCruiseCalls = slate.calls;
  runtimeDatedCruiseMonths = new Set(slate.months);
}

/** Active dated calls — live slate when one is applied, otherwise the seed. */
export function getDatedCruiseCalls(): readonly DatedCruiseCall[] {
  return runtimeDatedCruiseCalls ?? DATED_CRUISE_CALLS;
}

export function cruiseSlateRevision(slate: CruiseSlate): string {
  return `${slate.source}:${slate.updatedAt}:${slate.calls.length}:${slate.months.join(",")}`;
}

export function hasDatedCruiseSchedule(dateISO: string): boolean {
  const months = runtimeDatedCruiseMonths ?? BUNDLED_DATED_CRUISE_MONTH_SET;
  return months.has(dateISO.slice(0, 7));
}

export const TYPICAL_CRUISE_CALLS: readonly TypicalCruiseCall[] = [
  // Taino Bay — patterns from the Oct 2026 MITUR slate (fallback outside dated months)
  {
    id: "taino-ncl-luna",
    port: "taino-bay",
    weekdays: [1],
    ship: "Norwegian Luna",
    sailMinutes: 15 * 60,
    allAboardMinutes: AA(15),
  },
  {
    id: "taino-msc-world-america",
    port: "taino-bay",
    weekdays: [1],
    ship: "MSC World America",
    sailMinutes: 17 * 60,
    allAboardMinutes: AA(17),
  },
  {
    id: "taino-celebrity-beyond",
    port: "taino-bay",
    weekdays: [2],
    ship: "Celebrity Beyond",
    sailMinutes: CLOCK(14, 30),
    allAboardMinutes: AA(14, 30),
  },
  {
    id: "taino-ncl-prima",
    port: "taino-bay",
    weekdays: [2],
    ship: "Norwegian Prima",
    sailMinutes: 16 * 60,
    allAboardMinutes: AA(16),
  },
  {
    id: "taino-resilient-lady",
    port: "taino-bay",
    weekdays: [3],
    ship: "Resilient Lady",
    sailMinutes: 19 * 60,
    allAboardMinutes: AA(19),
  },
  {
    id: "taino-ncl-luna-thu",
    port: "taino-bay",
    weekdays: [4],
    ship: "Norwegian Luna",
    sailMinutes: 18 * 60,
    allAboardMinutes: AA(18),
  },
  {
    id: "taino-oasis",
    port: "taino-bay",
    weekdays: [6],
    ship: "Oasis of the Seas",
    sailMinutes: 15 * 60,
    allAboardMinutes: AA(15),
  },
  // Amber Cove — Carnival / Princess afternoon windows
  {
    id: "amber-carnival-afternoon",
    port: "amber-cove",
    weekdays: [2, 3, 4],
    ship: "Carnival (~5 PM sail)",
    sailMinutes: 17 * 60,
    allAboardMinutes: AA(17),
  },
  {
    id: "amber-princess-late",
    port: "amber-cove",
    weekdays: [2, 3],
    ship: "Princess (~6 PM)",
    sailMinutes: 18 * 60,
    allAboardMinutes: AA(18),
  },
  {
    id: "amber-vista-late",
    port: "amber-cove",
    weekdays: [2, 4],
    ship: "Carnival Vista (~6:30 PM)",
    sailMinutes: CLOCK(18, 30),
    allAboardMinutes: AA(18, 30),
  },
];

function datedCallsAsTypical(calls: readonly DatedCruiseCall[]): TypicalCruiseCall[] {
  return calls.map((call) => ({
    id: call.id,
    port: call.port,
    weekdays: [weekdayFromISO(call.date)] as const,
    ship: call.ship,
    sailMinutes: call.sailMinutes,
    allAboardMinutes: call.allAboardMinutes,
    arriveMinutes: call.arriveMinutes,
  }));
}

/** Ships that usually call this port on this local weekday (0=Sun … 6=Sat). */
export function typicalCruiseCallsForWeekday(
  port: CruisePortSlug,
  weekday: number,
): TypicalCruiseCall[] {
  if (!Number.isFinite(weekday)) return [];
  return TYPICAL_CRUISE_CALLS.filter(
    (call) => call.port === port && call.weekdays.includes(weekday),
  );
}

/**
 * Ships calling this port on the local calendar day.
 * When an official MITUR month is loaded ({@link DATED_CRUISE_CALLS}), use that
 * slate only — empty means no ships that day (do not invent weekday regulars).
 */
export function typicalCruiseCallsForPort(
  port: CruisePortSlug,
  now: Date = new Date(),
): TypicalCruiseCall[] {
  const date = localDateISO(now);
  if (hasDatedCruiseSchedule(date)) {
    return datedCallsAsTypical(
      getDatedCruiseCalls().filter(
        (call) => call.port === port && call.date === date,
      ),
    );
  }
  return typicalCruiseCallsForWeekday(port, weekdayFromISO(date));
}

/**
 * Day-aware all-aboard default: among today's calls, prefer the sail closest
 * to 17:00 (the modal Puerto Plata window); else the port static default.
 */
export function defaultAllAboardForPort(
  port: CruisePortSlug,
  now: Date = new Date(),
): number {
  const today = typicalCruiseCallsForPort(port, now);
  if (today.length === 0) return CRUISE_PORTS[port].defaultAllAboardMinutes;
  const target = 17 * 60;
  return today.reduce((best, call) =>
    Math.abs(call.sailMinutes - target) < Math.abs(best.sailMinutes - target)
      ? call
      : best,
  ).allAboardMinutes;
}

/** True when the MITUR/dated (or weekday fallback) slate lists a call today. */
export function portHasCruiseShipsToday(
  port: CruisePortSlug,
  now: Date = new Date(),
): boolean {
  return typicalCruiseCallsForPort(port, now).length > 0;
}

/** Ports with at least one ship call on the local calendar day. */
export function cruisePortsWithShipsToday(
  now: Date = new Date(),
): CruisePortSlug[] {
  return CRUISE_PORT_SLUGS.filter((port) => portHasCruiseShipsToday(port, now));
}

/** True when either Puerto Plata cruise pier has a ship today. */
export function hasCruiseShipsToday(now: Date = new Date()): boolean {
  return cruisePortsWithShipsToday(now).length > 0;
}

/**
 * Ports offered on the cruise page tabs.
 * When either pier has a call, both stay choosable — guests switch piers even
 * if MITUR lists ships at only one. Empty calendar days return [].
 */
export function cruisePortsSelectableToday(
  now: Date = new Date(),
): CruisePortSlug[] {
  return hasCruiseShipsToday(now) ? [...CRUISE_PORT_SLUGS] : [];
}

/**
 * Landing pier for “I'm on a ship” links: prefer a pier with a call today,
 * else the first selectable slug. Null when cruise mode is closed.
 */
export function defaultCruisePortToday(
  now: Date = new Date(),
): CruisePortSlug | null {
  return cruisePortsWithShipsToday(now)[0] ?? null;
}

const ROAD_FACTOR = 1.35;
const WALK_MAX_MINUTES = 18;
const TAXI_PAD_LONG_MINUTES = 8;
const TAXI_PAD_SHORT_MINUTES = 2;
const LONG_TAXI_METERS = 2000;
const TOO_FAR_DRIVE_MINUTES: Record<CruisePortSlug, number> = {
  "taino-bay": 12,
  "amber-cove": 32,
};
const TIGHT_SLACK_MINUTES = 25;
const ALL_DAY_WINDOW_MINUTES = 4 * 60;

/** DIY-unfriendly: sold on the ship, or a half-day commitment. */
const SHIP_EXCURSION_SLUGS = new Set<string>([
  "charcos-damajagua",
  "cayo-arena",
  "monkeyland-puerto-plata",
  "coconut-cove",

  "outback-adventures",
  "hacienda-cufa",
  "jamao-al-norte",
  "rio-martinico",
  "finca-papirucho",
  "teleferico-puerto-plata",
]);

const NIGHT_CATEGORIES = new Set<EventCategory>([
  "parties",
  "halloween",
  "christmas",
  "dance",
]);

/** Typical stay — not the attraction’s opening hours. */
const VISIT_MINUTES_BY_SLUG: Record<string, number> = {
  "fortaleza-san-felipe": 30,
  "faro-puerto-plata": 20,
  "letrero-puerto-plata": 15,
  "cuartel-bomberos-puerto-plata": 20,
  "taino-bay": 90,
  "amber-cove": 90,
  "malecon-puerto-plata": 45,
  "plaza-independencia": 25,
  "calle-sombrillas": 30,
  "museo-ambar": 45,
  "casa-de-la-cultura": 40,
  "cigar-town-pop": 30,
  "lokuras-pop": 60,
  "nova-salud-bienestar": 45,
  "camara-comercio-puerto-plata": 40,
  "ambar-lounge-pop": 40,
  "ivan-garcia-teatro-escuela": 35,
  "rum-legacy-museum": 45,
  "la-confluencia-museum": 40,
  "gregorio-luperon-museum": 40,
  "handmade-the-brand": 20,
  "macorix-house-of-rum": 40,
  "paseo-dona-blanca": 20,
  "anfiteatro-la-puntilla": 75,
  "victrola-037": 50,
  "meclao-rooftop": 60,
  "hotel-villa-taina": 90,
  "cremo-cigar-bar": 45,
  "disco-club-brugal": 45,
  "brugal-rum-center": 45,
  "ocean-world": 150,
  "playa-cofresi": 75,
  "don-limon-cofresi": 70,
  "los-tres-cocos-cofresi": 70,
  "cofresi-palm-beach-spa": 90,
  "crazy-lobster-maimon": 75,
  "paella-pop-el-pueblito": 60,
  "fun-city": 90,
  "grecialandia": 150,
  "waterworks-sosua": 45,
  "playa-dorada-golf": 120,
  "blue-jacktar-playa-dorada": 60,
  "senor-rock-playa-dorada": 60,
  "coconut-cove": 180,
  "playa-costambar": 60,
  "el-carey-puerto-plata": 60,
  "del-oro-chocolate-factory": 45,
};

const DEFAULT_VISIT_BY_CATEGORY: Record<EventCategory, number> = {
  culture: 45,
  "food-drinks": 60,
  adventure: 90,
  sports: 75,
  performances: 75,
  music: 75,
  concert: 90,
  festivals: 90,
  "health-wellness": 60,
  business: 45,
  parties: 90,
  halloween: 90,
  christmas: 90,
  dance: 90,
};

export type CruiseItineraryId =
  | "taino-walk"
  | "taino-culture"
  | "amber-local"
  | "amber-centro";

export type CruiseItinerary = {
  id: CruiseItineraryId;
  port: CruisePortSlug;
  /** Inclusive loop time including walking between stops. */
  typicalMinutes: number;
  /** Extra taxi minutes from the port (Centro from Amber Cove). */
  taxiMinutes: number;
  stopSlugs: readonly string[];
};

export const CRUISE_ITINERARIES: readonly CruiseItinerary[] = [
  {
    id: "taino-walk",
    port: "taino-bay",
    typicalMinutes: 220,
    taxiMinutes: 0,
    stopSlugs: [
      "fortaleza-san-felipe",
      "faro-puerto-plata",
      "letrero-puerto-plata",
      "cuartel-bomberos-puerto-plata",
      "calle-sombrillas",
      "museo-ambar",
    ],
  },
  {
    id: "taino-culture",
    port: "taino-bay",
    typicalMinutes: 120,
    taxiMinutes: 0,
    stopSlugs: [
      "rum-legacy-museum",
      "cigar-town-pop",
      "plaza-independencia",
    ],
  },
  {
    id: "amber-local",
    port: "amber-cove",
    typicalMinutes: 150,
    taxiMinutes: 12,
    stopSlugs: [
      "crazy-lobster-maimon",
      "ocean-world",
      "playa-cofresi",
    ],
  },
  {
    id: "amber-centro",
    port: "amber-cove",
    typicalMinutes: 210,
    taxiMinutes: 50,
    stopSlugs: [
      "fortaleza-san-felipe",
      "calle-sombrillas",
      "museo-ambar",
    ],
  },
];

export function isCruisePortSlug(value: string | null | undefined): value is CruisePortSlug {
  return value === "taino-bay" || value === "amber-cove";
}

export function cruisePath(
  locale: Locale,
  port: CruisePortSlug,
  allAboardMinutes?: number,
  now: Date = new Date(),
): string {
  const base = `/${locale}/cruise/${port}`;
  if (
    allAboardMinutes == null ||
    allAboardMinutes === defaultAllAboardForPort(port, now)
  ) {
    return base;
  }
  return `${base}?allAboard=${formatAllAboardParam(allAboardMinutes)}`;
}

export function isCruiseItineraryId(
  value: string | null | undefined,
): value is CruiseItineraryId {
  return CRUISE_ITINERARIES.some((loop) => loop.id === value);
}

export function itineraryById(
  id: string | null | undefined,
): CruiseItinerary | null {
  if (!isCruiseItineraryId(id)) return null;
  return CRUISE_ITINERARIES.find((loop) => loop.id === id) ?? null;
}

export function cruiseLoopPath(
  locale: Locale,
  port: CruisePortSlug,
  loopId: CruiseItineraryId,
  allAboardMinutes?: number,
  now: Date = new Date(),
): string {
  const base = `/${locale}/cruise/${port}/${loopId}`;
  if (
    allAboardMinutes == null ||
    allAboardMinutes === defaultAllAboardForPort(port, now)
  ) {
    return base;
  }
  return `${base}?allAboard=${formatAllAboardParam(allAboardMinutes)}`;
}

export type CruiseTravelProfile = "walking" | "driving";

export function loopTravelProfile(
  itinerary: Pick<CruiseItinerary, "taxiMinutes">,
): CruiseTravelProfile {
  return itinerary.taxiMinutes > 0 ? "driving" : "walking";
}

export type LoopWaypoint = {
  kind: "port" | "stop";
  slug: string;
  name: string;
  lat: number;
  lng: number;
};

export type LoopMapStop = {
  lat: number;
  lng: number;
  kind: "port" | "stop";
  label?: string;
  number?: number;
  href?: string;
  /** Venue / event hero for the pin sheet card. */
  imageUrl?: string;
  /** Street + city line under the title. */
  placeLine?: string;
  /** Venue or event blurb on the pin sheet. */
  description?: string;
  /** Venue phone when the stop has no live event. */
  phone?: string;
  /** Live listing at this stop — pin card shows event meta + description. */
  event?: Event;
};

/** Closed circuit: port → stops → port. Null if no stop has coordinates. */
export function loopWaypoints(
  port: CruisePort,
  itinerary: CruiseItinerary,
  venues: Pick<Venue, "slug" | "name" | "lat" | "lng">[],
  portName: string,
): LoopWaypoint[] | null {
  const bySlug = new Map(venues.map((venue) => [venue.slug, venue]));
  const stops: LoopWaypoint[] = [];
  for (const slug of itinerary.stopSlugs) {
    const venue = bySlug.get(slug);
    if (
      !venue ||
      !Number.isFinite(venue.lat) ||
      !Number.isFinite(venue.lng)
    ) {
      continue;
    }
    stops.push({
      kind: "stop",
      slug: venue.slug,
      name: venue.name,
      lat: venue.lat,
      lng: venue.lng,
    });
  }
  if (stops.length === 0) return null;

  const ship: LoopWaypoint = {
    kind: "port",
    slug: port.slug,
    name: portName,
    lat: port.lat,
    lng: port.lng,
  };
  return [ship, ...stops, { ...ship }];
}

export function parseAllAboardMinutes(
  value: string | null | undefined,
  fallback = DEFAULT_ALL_ABOARD_MINUTES,
): number {
  if (!value?.trim()) return fallback;
  const raw = value.trim();

  const hm = raw.match(/^(\d{1,2})[:.](\d{2})$/);
  if (hm) {
    const hours = Number(hm[1]);
    const minutes = Number(hm[2]);
    if (hours >= 0 && hours <= 23 && minutes >= 0 && minutes <= 59) {
      return hours * 60 + minutes;
    }
  }

  const compact = raw.match(/^(\d{2})(\d{2})$/);
  if (compact) {
    const hours = Number(compact[1]);
    const minutes = Number(compact[2]);
    if (hours >= 0 && hours <= 23 && minutes >= 0 && minutes <= 59) {
      return hours * 60 + minutes;
    }
  }

  const window = parseEventTimeWindow(raw);
  if (window) return window.start;

  return fallback;
}

export function formatAllAboardParam(minutes: number): string {
  const clamped = clampMinutes(minutes);
  const hours = Math.floor(clamped / 60);
  const mins = clamped % 60;
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}

export function formatClockMinutes(minutes: number, locale: Locale): string {
  const clamped = clampMinutes(minutes);
  const hours24 = Math.floor(clamped / 60);
  const mins = clamped % 60;
  if (locale === "en") {
    const meridiem = hours24 >= 12 ? "PM" : "AM";
    const hours12 = hours24 % 12 || 12;
    return `${hours12}:${String(mins).padStart(2, "0")} ${meridiem}`;
  }
  return `${String(hours24).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}

type DurationParts = { hours: number; minutes: number };

/** CLDR short duration: "1 hr, 26 min" / "1 h y 26 min" / "1 h et 26 min". */
export function formatRemainingDuration(
  totalMinutes: number,
  locale: Locale,
): string {
  const clamped = Math.max(0, Math.round(totalMinutes));
  const hours = Math.floor(clamped / 60);
  const minutes = clamped % 60;
  const duration: DurationParts = { hours, minutes };
  const DurationFormat = (
    Intl as typeof Intl & {
      DurationFormat?: new (
        locales?: Intl.LocalesArgument,
        options?: {
          style?: "long" | "short" | "narrow" | "digital";
          hoursDisplay?: "auto" | "always";
          minutesDisplay?: "auto" | "always";
        },
      ) => { format(value: DurationParts): string };
    }
  ).DurationFormat;
  if (DurationFormat) {
    return new DurationFormat(locale, {
      style: "short",
      hoursDisplay: "auto",
      minutesDisplay: hours === 0 ? "always" : "auto",
    }).format(duration);
  }
  return formatRemainingDurationFallback(duration, locale);
}

function formatRemainingDurationFallback(
  { hours, minutes }: DurationParts,
  locale: Locale,
): string {
  const parts: string[] = [];
  if (hours > 0) {
    parts.push(
      new Intl.NumberFormat(locale, {
        style: "unit",
        unit: "hour",
        unitDisplay: "short",
      }).format(hours),
    );
  }
  if (minutes > 0 || hours === 0) {
    parts.push(
      new Intl.NumberFormat(locale, {
        style: "unit",
        unit: "minute",
        unitDisplay: "short",
      }).format(minutes),
    );
  }
  return new Intl.ListFormat(locale, { style: "narrow", type: "unit" }).format(
    parts,
  );
}

/**
 * Home “I’m on a ship today” control — only while passengers are typically
 * ashore (after morning dock, before late all-aboard) **and** the calendar
 * lists a ship today. Empty MITUR days and overnight stay in normal home.
 */
export function isCruiseHomeShipPillHours(now: Date = new Date()): boolean {
  if (!hasCruiseShipsToday(now)) return false;
  const minutes = localMinutesOfDay(now);
  return minutes >= 7 * 60 && minutes < 18 * 60 + 30;
}

export function localMinutesOfDay(now: Date = new Date()): number {
  const formatted = new Intl.DateTimeFormat("en-GB", {
    timeZone: APP_TIMEZONE,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(now);
  const [hours, minutes] = formatted.split(":").map(Number);
  return (hours || 0) * 60 + (minutes || 0);
}

export function leaveByMinutes(port: CruisePort, allAboardMinutes: number): number {
  return Math.max(0, clampMinutes(allAboardMinutes) - port.leaveBufferMinutes);
}

export function minutesUntil(targetMinutes: number, now: Date = new Date()): number {
  return targetMinutes - localMinutesOfDay(now);
}

export type CruiseDayPhase = "open" | "leave-now" | "sailed";

/** `sailed` = past the chosen return time; `leave-now` = still before it, but past leave-by. */
export function cruiseDayPhase(
  port: CruisePort,
  allAboardMinutes: number,
  now: Date = new Date(),
): CruiseDayPhase {
  if (minutesUntil(clampMinutes(allAboardMinutes), now) <= 0) return "sailed";
  if (minutesUntil(leaveByMinutes(port, allAboardMinutes), now) <= 0) {
    return "leave-now";
  }
  return "open";
}

/** Same calendar day at `hour`:00 in America/Santo_Domingo (no DST). */
export function atLocalHour(now: Date, hour: number): Date {
  const day = localDateISO(now);
  const utcHour = hour + 4; // AST is UTC−4 year-round
  return new Date(`${day}T${String(utcHour).padStart(2, "0")}:00:00.000Z`);
}

function clampMinutes(minutes: number): number {
  if (!Number.isFinite(minutes)) return DEFAULT_ALL_ABOARD_MINUTES;
  return Math.min(23 * 60 + 59, Math.max(0, Math.round(minutes)));
}

export type CruiseTravel = {
  meters: number;
  walkMinutes: number;
  driveMinutes: number;
  kind: "walk" | "taxi";
};

export function cruiseTravelFromPort(
  port: CruisePort,
  coords: { lat: number; lng: number },
): CruiseTravel {
  const roadMeters = haversineMeters(port, coords) * ROAD_FACTOR;
  const walkMinutes = walkMinutesFromMeters(roadMeters);
  const driveMinutes =
    driveMinutesFromMeters(roadMeters) +
    (roadMeters > LONG_TAXI_METERS ? TAXI_PAD_LONG_MINUTES : TAXI_PAD_SHORT_MINUTES);
  if (walkMinutes <= WALK_MAX_MINUTES) {
    return { meters: roadMeters, walkMinutes, driveMinutes, kind: "walk" };
  }
  return { meters: roadMeters, walkMinutes, driveMinutes, kind: "taxi" };
}

export function getCruiseVisitMinutes(
  event: Pick<Event, "venueSlug" | "category" | "time">,
): number {
  if (event.venueSlug && VISIT_MINUTES_BY_SLUG[event.venueSlug]) {
    return VISIT_MINUTES_BY_SLUG[event.venueSlug]!;
  }
  const window = parseEventTimeWindow(event.time);
  if (window) {
    const span =
      window.end >= window.start
        ? window.end - window.start
        : 1440 - window.start + window.end;
    if (span >= 20 && span < ALL_DAY_WINDOW_MINUTES) {
      return Math.min(span, 75);
    }
  }
  return DEFAULT_VISIT_BY_CATEGORY[event.category] ?? 60;
}

export type CruiseRankedEvent = {
  event: Event;
  fit: CruiseFit;
  travel: CruiseTravel | null;
  visitMinutes: number;
  neededMinutes: number;
  /** Minutes after this stop to still make leave-by (negative = over). */
  slackMinutes: number;
};

function isNightlifeTooLate(
  event: Event,
  leaveBy: number,
): boolean {
  const window = parseEventTimeWindow(event.time);
  if (window && window.start >= 17 * 60) return true;
  if (window && window.start >= leaveBy - 30) return true;
  if (NIGHT_CATEGORIES.has(event.category) && (!window || window.start >= 16 * 60)) {
    return true;
  }
  return false;
}

function travelMinutesOf(travel: CruiseTravel): number {
  return travel.kind === "walk" ? travel.walkMinutes : travel.driveMinutes;
}

function isForeignPortPocket(
  port: CruisePort,
  pocket: WalkablePocketSlug | undefined,
): boolean {
  if (!pocket) return false;
  for (const other of Object.values(CRUISE_PORTS)) {
    if (other.slug === port.slug) continue;
    if (other.walkablePockets.includes(pocket)) return true;
  }
  return false;
}

/** Centro is ~25 min from Amber Cove — under the taxi cap, but not “near this port”. */
function isCloserToOtherPort(
  port: CruisePort,
  coords: { lat: number; lng: number },
): boolean {
  const here = travelMinutesOf(cruiseTravelFromPort(port, coords));
  for (const other of Object.values(CRUISE_PORTS)) {
    if (other.slug === port.slug) continue;
    const there = travelMinutesOf(cruiseTravelFromPort(other, coords));
    if (there < here) return true;
  }
  return false;
}

function classifyCruiseEvent(
  event: Event,
  port: CruisePort,
  leaveBy: number,
  nowMinutes: number,
): CruiseRankedEvent {
  const visitMinutes = getCruiseVisitMinutes(event);
  const coords = resolveEventCoords(event);
  const travel = coords ? cruiseTravelFromPort(port, coords) : null;
  const pocket = getPocketForEvent(event);
  const pocketSlug = pocket?.slug;
  const inWalkablePocket = Boolean(
    pocketSlug && port.walkablePockets.includes(pocketSlug),
  );

  const travelMinutes = travel
    ? travel.kind === "walk"
      ? travel.walkMinutes
      : travel.driveMinutes
    : inWalkablePocket
      ? 12
      : 40;

  const window = parseEventTimeWindow(event.time);
  const notOpenYet =
    window && nowMinutes < window.start ? window.start - nowMinutes : 0;
  const outbound = travel?.kind === "walk" ? travel.walkMinutes : travelMinutes;
  const inbound = outbound;
  const neededMinutes = outbound + Math.max(notOpenYet, 0) + visitMinutes + inbound;
  const remaining = leaveBy - nowMinutes;
  const slackMinutes = remaining - neededMinutes;

  let fit: CruiseFit = "walk";

  if (SHIP_EXCURSION_SLUGS.has(event.venueSlug ?? "")) {
    fit = "ship-excursion";
  } else if (isNightlifeTooLate(event, leaveBy)) {
    fit = "too-late-night";
  } else if (window && window.start > leaveBy) {
    fit = "too-late";
  } else if (isForeignPortPocket(port, pocketSlug)) {
    fit = "too-far";
  } else if (coords && isCloserToOtherPort(port, coords)) {
    fit = "too-far";
  } else if (!coords && !inWalkablePocket) {
    fit = "too-far";
  } else if (
    travel &&
    travel.kind === "taxi" &&
    travel.driveMinutes > TOO_FAR_DRIVE_MINUTES[port.slug]
  ) {
    fit = "too-far";
  } else if (neededMinutes > remaining) {
    fit = "too-long";
  } else if (!travel || travel.kind === "walk") {
    fit = slackMinutes < TIGHT_SLACK_MINUTES ? "tight" : "walk";
  } else if (slackMinutes < TIGHT_SLACK_MINUTES) {
    fit = "tight";
  } else {
    fit = "short-taxi";
  }

  return {
    event,
    fit,
    travel: travel ?? (inWalkablePocket
      ? {
          meters: 800,
          walkMinutes: 12,
          driveMinutes: 5,
          kind: "walk",
        }
      : null),
    visitMinutes,
    neededMinutes,
    slackMinutes,
  };
}

const FIT_RANK: Record<CruiseFit, number> = {
  walk: 0,
  "short-taxi": 1,
  tight: 2,
  "too-long": 3,
  "too-late": 4,
  "too-late-night": 5,
  "too-far": 6,
  "ship-excursion": 7,
};

export const CRUISE_VISIBLE_FITS: ReadonlySet<CruiseFit> = new Set([
  "walk",
  "short-taxi",
  "tight",
]);

export function rankCruiseEvents(
  events: Event[],
  portSlug: CruisePortSlug,
  allAboardMinutes: number,
  now: Date = new Date(),
): CruiseRankedEvent[] {
  const port = CRUISE_PORTS[portSlug];
  const leaveBy = leaveByMinutes(port, allAboardMinutes);
  const nowMinutes = localMinutesOfDay(now);
  const todayIso = localDateISO(now);

  const ranked: CruiseRankedEvent[] = [];
  for (const event of events) {
    if (event.format === "digital") continue;
    if (event.temporarilyClosed) continue;
    if (event.id.startsWith("cruise-call-")) continue;
    if (!eventMatchesCity(event, "puerto-plata")) continue;
    if (!happensOnLocalDate(event, todayIso)) continue;
    if (!isEventActiveToday(event, now)) continue;
    ranked.push(classifyCruiseEvent(event, port, leaveBy, nowMinutes));
  }

  ranked.sort((a, b) => {
    const fitDelta = FIT_RANK[a.fit] - FIT_RANK[b.fit];
    if (fitDelta !== 0) return fitDelta;
    // On-pier village (slug matches the port) beats a 30-min Centro stop.
    const aVillage = a.event.venueSlug === portSlug ? 0 : 1;
    const bVillage = b.event.venueSlug === portSlug ? 0 : 1;
    if (aVillage !== bVillage) return aVillage - bVillage;
    const aTravel =
      a.travel?.kind === "walk"
        ? a.travel.walkMinutes
        : (a.travel?.driveMinutes ?? 99);
    const bTravel =
      b.travel?.kind === "walk"
        ? b.travel.walkMinutes
        : (b.travel?.driveMinutes ?? 99);
    if (aTravel !== bTravel) return aTravel - bTravel;
    return a.visitMinutes - b.visitMinutes;
  });

  return ranked;
}

export function visibleCruiseEvents(
  ranked: CruiseRankedEvent[],
): CruiseRankedEvent[] {
  return ranked.filter((item) => CRUISE_VISIBLE_FITS.has(item.fit));
}

export type CruiseItineraryFit = "fits" | "tight" | "too-late";

export function itinerariesForPort(port: CruisePortSlug): CruiseItinerary[] {
  return CRUISE_ITINERARIES.filter((loop) => loop.port === port);
}

/** Whether a saved loop still fits before leave-by. */
export function itineraryTimeFit(
  loop: CruiseItinerary,
  remainingMinutes: number,
): CruiseItineraryFit {
  if (remainingMinutes <= 0) return "too-late";
  const needed =
    loop.id === "amber-centro"
      ? 210
      : loop.typicalMinutes + loop.taxiMinutes;
  if (needed <= remainingMinutes) return "fits";
  if (needed <= remainingMinutes + TIGHT_SLACK_MINUTES) return "tight";
  return "too-late";
}

/** Loops that still fit (or are tight) before leave-by — drop too-late ones. */
export function viableItinerariesForPort(
  port: CruisePortSlug,
  remainingMinutes: number,
): CruiseItinerary[] {
  return itinerariesForPort(port).filter(
    (loop) => itineraryTimeFit(loop, remainingMinutes) !== "too-late",
  );
}

/** Venue slugs that belong on this port’s “near here” rail — not a taxi into Centro. */
export function cruiseVenueAllowlist(port: CruisePortSlug): string[] {
  const slugs = new Set<string>();
  for (const loop of CRUISE_ITINERARIES) {
    if (loop.port !== port) continue;
    if (loop.taxiMinutes > 15) continue;
    for (const slug of loop.stopSlugs) slugs.add(slug);
  }
  if (port === "taino-bay") {
    for (const slug of [
      "taino-bay",
      "malecon-puerto-plata",
      "plaza-independencia",
      "casa-de-la-cultura",
      "paseo-dona-blanca",
      "brugal-rum-center",
      "macorix-house-of-rum",
      "victrola-037",
    ]) {
      slugs.add(slug);
    }
  } else {
    for (const slug of [
      "amber-cove",
      "playa-cofresi",
      "don-limon-cofresi",
      "los-tres-cocos-cofresi",
    ]) {
      slugs.add(slug);
    }
    slugs.delete("fortaleza-san-felipe");
  }
  return [...slugs];
}

export type CruiseStopLink = {
  slug: string;
  name: string;
  href: string;
  imageUrl?: string;
  placeLine?: string;
  description?: string;
  phone?: string;
  /** True when href points at a live event rather than the venue page. */
  isEvent?: boolean;
  event?: Event;
};

export function resolveItineraryStops(
  itinerary: CruiseItinerary,
  locale: Locale,
  events: Event[],
  venues: Venue[],
): CruiseStopLink[] {
  const bySlug = new Map(venues.map((venue) => [venue.slug, venue]));
  return itinerary.stopSlugs.flatMap((slug) => {
    const venue = bySlug.get(slug);
    const live = events.find((event) => event.venueSlug === slug);
    const name = venue?.name ?? live?.venue ?? slug;
    const href = live
      ? `/${locale}/event/${live.id}`
      : venueDetailPath(locale, slug);
    const imageUrl =
      live?.imageUrl?.trim() ||
      venue?.imageUrl?.trim() ||
      getVenueImageUrl(slug) ||
      undefined;
    const placeLine = [
      getVenueStreetAddress(slug) || live?.address?.trim(),
      venue?.city,
    ]
      .filter(Boolean)
      .join(", ");
    const description =
      live?.description?.trim() || venue?.description?.trim() || undefined;
    const phone = live?.phone?.trim() || venue?.phone?.trim() || undefined;
    return [
      {
        slug,
        name,
        href,
        ...(imageUrl ? { imageUrl } : {}),
        ...(placeLine ? { placeLine } : {}),
        ...(description ? { description } : {}),
        ...(phone ? { phone } : {}),
        ...(live ? { isEvent: true, event: live } : {}),
      },
    ];
  });
}

export function cruiseHeroEvent(ranked: CruiseRankedEvent[]): Event | null {
  const visible = visibleCruiseEvents(ranked);
  return (
    visible.find((item) => Boolean(item.event.imageUrl?.trim()))?.event ??
    visible[0]?.event ??
    null
  );
}
