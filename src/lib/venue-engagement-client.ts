import { getDeviceId } from "@/lib/device-id";

/** Fire-and-forget share credit for home Local/Visitor ranking (via event id). */
export function recordVenueShare(eventId: string): void {
  const deviceId = getDeviceId();
  if (!deviceId || !eventId) return;
  void fetch("/api/venues/engagement", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind: "share", eventId, deviceId }),
    keepalive: true,
  }).catch(() => {
    /* ranking is best-effort */
  });
}

/** Fire-and-forget share credit when sharing a venue detail page. */
export function recordVenuePageShare(venueSlug: string): void {
  const deviceId = getDeviceId();
  if (!deviceId || !venueSlug) return;
  void fetch("/api/venues/engagement", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind: "share", venueSlug, deviceId }),
    keepalive: true,
  }).catch(() => {
    /* ranking is best-effort */
  });
}

/** Fire-and-forget save credit when bookmarking a venue detail page. */
export function recordVenuePageSave(
  venueSlug: string,
  action: "add" | "remove",
): void {
  const deviceId = getDeviceId();
  if (!deviceId || !venueSlug) return;
  void fetch("/api/venues/engagement", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind: "save", venueSlug, action, deviceId }),
    keepalive: true,
  }).catch(() => {
    /* ranking is best-effort */
  });
}
