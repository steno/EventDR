import type { Dictionary } from "@/i18n/dictionaries";
import type { TimeRange } from "@/lib/filters";
import { addDaysISO, localDateISO } from "@/lib/event-dates";
import {
  getEventLiveStatus,
  happensOnLocalDate,
  isEndingSoon,
  isEventActiveToday,
  isStartingSoon,
  parseEventTimeWindow,
  type EventLiveFields,
  type EventLiveStatus,
} from "@/lib/event-status";

export interface LiveStatusDisplay {
  status: EventLiveStatus;
  label: string;
}

export interface LiveStatusDisplayOptions {
  /** Skip date badges when the parent list is already filtered to that range. */
  listTimeRange?: TimeRange;
  /**
   * All-tab day groups already name the day — omit Today / Tomorrow chips.
   * Keep Ended / live / starts-soon / closed.
   */
  omitRelativeDayLabels?: boolean;
}

export function formatEventLiveStatusLabel(
  status: EventLiveStatus,
  dict: Dictionary,
): string | null {
  switch (status) {
    case "live":
      return dict.events.happeningNow;
    case "ending":
      return dict.events.endsSoon;
    case "upcoming":
      return dict.events.startsSoon;
    case "closedToday":
      return dict.events.closedForToday;
    case "temporarilyClosed":
      return dict.events.temporarilyClosed;
    case "permanentlyClosed":
      return dict.events.permanentlyClosed;
    case "soldOut":
      return dict.events.soldOut;
    case "ended":
      return dict.events.eventEnded;
    default:
      return null;
  }
}

/**
 * Free-text "hours" that are not a real same-day session window
 * (appointment / on-request). Missing time is different — weekly flyer
 * seeds often omit clocks but still run that calendar day.
 */
function isOnRequestHoursLabel(time?: string): boolean {
  const raw = time?.trim();
  if (!raw) return false;
  return /by\s+reservation|on\s+request|appointment\s+only/i.test(raw);
}

/** Label when status is unknown but the event is still active today. */
function fallbackLiveStatusDisplay(
  event: EventLiveFields,
  dict: Dictionary,
  now: Date,
): LiveStatusDisplay | null {
  if (!isEventActiveToday(event, now)) return null;

  const status = getEventLiveStatus(event, now);
  if (status === "upcoming") {
    if (isStartingSoon(event, now)) {
      return { status: "upcoming", label: dict.events.startsSoon };
    }
    return null;
  }
  if (status === "closedToday") {
    return { status: "closedToday", label: dict.events.closedForToday };
  }
  if (status === "ended") {
    return { status: "ended", label: dict.events.eventEnded };
  }
  if (status === "live" && isEndingSoon(event, now)) {
    return { status: "ending", label: dict.events.endsSoon };
  }
  if (status === "live") {
    // No clock window → don't invent "Happening now".
    if (!parseEventTimeWindow(event.time)) return null;
    return { status: "live", label: dict.events.eventStarted };
  }
  return null;
}

export function resolveLiveStatusDisplay(
  event: EventLiveFields,
  dict: Dictionary,
  now: Date = new Date(),
  options?: LiveStatusDisplayOptions,
): LiveStatusDisplay | null {
  if (event.permanentlyClosed) {
    return {
      status: "permanentlyClosed",
      label: dict.events.permanentlyClosed,
    };
  }
  if (event.temporarilyClosed) {
    return {
      status: "temporarilyClosed",
      label: dict.events.temporarilyClosed,
    };
  }
  if (event.soldOut) {
    return {
      status: "soldOut",
      label: dict.events.soldOut,
    };
  }

  const today = localDateISO(now);
  const start = event.date?.trim();
  const end = (event.endDate ?? event.date)?.trim();
  if (!start || !end) return null;

  const status = getEventLiveStatus(event, now);

  // Overnight sessions can still be live after their calendar end date (past midnight).
  const endDay = end.length >= 10 ? end.slice(0, 10) : end;
  if (endDay < today) {
    if (status === "live" || status === "ending") {
      if (status === "live" && isEndingSoon(event, now)) {
        return { status: "ending", label: dict.events.endsSoon };
      }
      return {
        status,
        label: formatEventLiveStatusLabel(status, dict) ?? dict.events.happeningNow,
      };
    }
    return { status: "ended", label: dict.events.eventEnded };
  }

  if (status === "live" && isEndingSoon(event, now)) {
    return { status: "ending", label: dict.events.endsSoon };
  }

  // Near-future list cards (Our picks "All") — intraday labels are misleading here.
  if (start > today) {
    if (start === addDaysISO(today, 1)) {
      if (
        options?.listTimeRange === "tomorrow" ||
        options?.omitRelativeDayLabels
      ) {
        return null;
      }
      return { status: "upcoming", label: dict.time.tomorrow };
    }
    return null;
  }

  if (!happensOnLocalDate(event, today)) return null;

  // Appointment / reservation hours are not a session window — no live chip
  // and no "Closed for the day" after the untimed 6 PM cutoff.
  if (isOnRequestHoursLabel(event.time)) return null;

  // Untimed / missing clocks: calm "Happening today" (not "Happening now").
  // On the Today rail/list the section already says Today — omit the chip
  // for timed and untimed alike. Same for All day groups.
  if (status === "unknown") {
    if (options?.listTimeRange === "today" || options?.omitRelativeDayLabels) {
      return null;
    }
    return { status: "unknown", label: dict.events.happeningToday };
  }

  // Same calendar day, doors still hours away — don't cry "starts soon" at 12:30 AM.
  // Timed events still get a calm "Happening today" until doors are soon.
  if (status === "upcoming" && !isStartingSoon(event, now)) {
    if (options?.listTimeRange === "today" || options?.omitRelativeDayLabels) {
      return null;
    }
    return { status: "unknown", label: dict.events.happeningToday };
  }

  const directLabel = formatEventLiveStatusLabel(status, dict);
  if (directLabel) {
    return { status, label: directLabel };
  }

  return fallbackLiveStatusDisplay(event, dict, now);
}

export function getEventLiveStatusLabel(
  event: EventLiveFields,
  dict: Dictionary,
  now?: Date,
  options?: LiveStatusDisplayOptions,
): string | null {
  return resolveLiveStatusDisplay(event, dict, now, options)?.label ?? null;
}

/** Soft pastel on solid cards; opaque fills when the badge sits on photo media. */
export type EventStatusBadgeSurface = "default" | "onMedia";

export function eventStatusBadgeClass(
  status: EventLiveStatus,
  surface: EventStatusBadgeSurface = "default",
): string {
  if (surface === "onMedia") {
    // Opaque shells — translucent dark-mode pastels wash out on busy flyers.
    switch (status) {
      case "live":
        return "bg-orange-600 text-white shadow-[0_1px_2px_rgba(0,0,0,0.4)]";
      case "ending":
        return "bg-amber-400 text-neutral-950 shadow-[0_1px_2px_rgba(0,0,0,0.35)]";
      case "upcoming":
        return "bg-sky-600 text-white shadow-[0_1px_2px_rgba(0,0,0,0.4)]";
      case "unknown":
        return "bg-teal-600 text-white shadow-[0_1px_2px_rgba(0,0,0,0.4)]";
      case "closedToday":
        return "bg-violet-600 text-white shadow-[0_1px_2px_rgba(0,0,0,0.4)]";
      case "temporarilyClosed":
      case "permanentlyClosed":
      case "soldOut":
        return "bg-rose-600 text-white shadow-[0_1px_2px_rgba(0,0,0,0.4)]";
      case "ended":
        return "bg-neutral-800/90 text-neutral-100 shadow-[0_1px_2px_rgba(0,0,0,0.4)]";
      default:
        return "";
    }
  }

  // Soft pastel on light; tinted solid pills in dark so chips stay visible on
  // dark cards (avoid near-black shells that disappear).
  switch (status) {
    case "live":
      return "bg-orange-50 text-orange-700 dark:bg-orange-500/25 dark:text-orange-200 dark:ring-1 dark:ring-orange-400/35";
    case "ending":
      return "bg-amber-50 text-amber-800 dark:bg-amber-500/25 dark:text-amber-200 dark:ring-1 dark:ring-amber-400/35";
    case "upcoming":
      return "bg-sky-50 text-sky-800 dark:bg-sky-500/25 dark:text-sky-200 dark:ring-1 dark:ring-sky-400/35";
    case "unknown":
      // Untimed "on today" — calmer than live orange so it doesn't read as in-progress.
      return "bg-teal-50 text-teal-800 dark:bg-teal-500/25 dark:text-teal-200 dark:ring-1 dark:ring-teal-400/35";
    case "closedToday":
      return "bg-violet-50 text-violet-800 dark:bg-violet-500/25 dark:text-violet-200 dark:ring-1 dark:ring-violet-400/35";
    case "temporarilyClosed":
    case "permanentlyClosed":
      return "bg-rose-50 text-rose-800 dark:bg-rose-500/25 dark:text-rose-200 dark:ring-1 dark:ring-rose-400/35";
    case "soldOut":
      return "bg-rose-50 text-rose-800 dark:bg-rose-500/25 dark:text-rose-200 dark:ring-1 dark:ring-rose-400/35";
    case "ended":
      return "bg-neutral-100 text-neutral-600 dark:bg-neutral-700/80 dark:text-neutral-200 dark:ring-1 dark:ring-white/15";
    default:
      return "";
  }
}
