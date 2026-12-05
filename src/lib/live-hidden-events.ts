import type { Event } from "@/lib/types";
import {
  fetchHiddenEventIds,
  isEventLiveHidden,
} from "@/lib/firebase/hidden-events";

/**
 * Parse a pasted event id or detail URL (`/en/event/foo`, full pop-event URL).
 */
export function parseEventIdInput(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  const fromPath = /\/(?:en|es|fr)\/event\/([^/?#]+)/i.exec(trimmed);
  if (fromPath?.[1]) {
    try {
      return decodeURIComponent(fromPath[1]).trim();
    } catch {
      return fromPath[1].trim();
    }
  }
  const bare = /(?:^|\/)event\/([^/?#]+)/i.exec(trimmed);
  if (bare?.[1]) {
    try {
      return decodeURIComponent(bare[1]).trim();
    } catch {
      return bare[1].trim();
    }
  }
  return trimmed.replace(/^\/+|\/+$/g, "");
}

export async function filterLiveHiddenEvents<T extends { id: string }>(
  events: T[],
): Promise<T[]> {
  if (events.length === 0) return events;
  // Skip Firebase during SSG — same guard as approved-event merges.
  if (process.env.NEXT_PHASE === "phase-production-build") return events;
  try {
    const hidden = await fetchHiddenEventIds();
    if (hidden.size === 0) return events;
    return events.filter((event) => !hidden.has(event.id));
  } catch {
    return events;
  }
}

export async function eventIsPubliclyVisible(id: string): Promise<boolean> {
  if (process.env.NEXT_PHASE === "phase-production-build") return true;
  try {
    return !(await isEventLiveHidden(id));
  } catch {
    return true;
  }
}

export function withoutLiveHiddenIds(
  events: Event[],
  hidden: Set<string>,
): Event[] {
  if (hidden.size === 0) return events;
  return events.filter((event) => !hidden.has(event.id));
}
