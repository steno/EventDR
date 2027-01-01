import { parseHomeCityParam, readHomeArea } from "@/lib/cities";
import { localDateISO } from "@/lib/event-dates";
import {
  hasSeenOnboarding,
  isCityPrimingHeld,
} from "@/lib/onboarding";

/** Inclusive AST window: New Year’s Eve through 3 January. */
export const HOLIDAY_HOURS_FROM = "2026-12-31";
export const HOLIDAY_HOURS_UNTIL = "2027-01-03";

export const HOLIDAY_HOURS_STORAGE_KEY = "pop-holiday-hours-2027";
export const HOLIDAY_HOURS_BANNER_STORAGE_KEY = "pop-holiday-hours-2027-banner";
export const HOLIDAY_HOURS_SEEN_EVENT = "pop-holiday-hours-seen";
export const HOLIDAY_HOURS_BANNER_DISMISSED_EVENT =
  "pop-holiday-hours-banner-dismissed";
export const CITY_PRIMING_CLOSED_EVENT = "pop-city-priming-closed";

/** In-tab fallback when localStorage is blocked. */
let holidayHoursSeenMemory = false;
let holidayHoursBannerDismissedMemory = false;

export function isHolidayHoursWindow(now: Date = new Date()): boolean {
  const today = localDateISO(now);
  return today >= HOLIDAY_HOURS_FROM && today <= HOLIDAY_HOURS_UNTIL;
}

export function hasSeenHolidayHoursNotice(): boolean {
  if (holidayHoursSeenMemory) return true;
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(HOLIDAY_HOURS_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function markHolidayHoursNoticeSeen(): void {
  holidayHoursSeenMemory = true;
  try {
    localStorage.setItem(HOLIDAY_HOURS_STORAGE_KEY, "1");
  } catch {
    /* Storage can be unavailable in private browsing. */
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(HOLIDAY_HOURS_SEEN_EVENT));
  }
}

export function hasDismissedHolidayHoursBanner(): boolean {
  if (holidayHoursBannerDismissedMemory) return true;
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(HOLIDAY_HOURS_BANNER_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function markHolidayHoursBannerDismissed(): void {
  holidayHoursBannerDismissedMemory = true;
  try {
    localStorage.setItem(HOLIDAY_HOURS_BANNER_STORAGE_KEY, "1");
  } catch {
    /* Storage can be unavailable in private browsing. */
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(HOLIDAY_HOURS_BANNER_DISMISSED_EVENT));
  }
}

export function notifyCityPrimingClosed(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(CITY_PRIMING_CLOSED_EVENT));
}

function isHomePath(pathname: string, locale: string): boolean {
  return pathname === `/${locale}` || pathname === `/${locale}/`;
}

/**
 * First-time home still asks for a city. Hold the holiday sheet until that
 * primer closes so the two overlays do not stack.
 */
export function shouldDeferHolidayHoursSheet(
  pathname: string,
  locale: string,
  search = "",
): boolean {
  if (!isHomePath(pathname, locale)) return false;
  if (isCityPrimingHeld()) return true;
  if (
    typeof document !== "undefined" &&
    document.querySelector('[aria-labelledby="city-priming-title"]')
  ) {
    return true;
  }
  const urlArea = parseHomeCityParam(
    new URLSearchParams(search.startsWith("?") ? search.slice(1) : search).get(
      "city",
    ),
  );
  const stored = readHomeArea();
  const areaChosen = urlArea.areaChosen || stored.areaChosen;
  return !areaChosen && !hasSeenOnboarding("city-primed");
}
