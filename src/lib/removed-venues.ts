/**
 * Ingest stub / out-of-scope venue pages — hide and delete from Firestore.
 * Cabarete Bay / Beach are area labels, not venues; Rafaella's Studio was a
 * weak Places snap ("Cabarete fitness"); Caleton Beach Club is Cap Cana
 * (East Coast), not North Coast; `grecialand` was a truncated ingest stub
 * (canonical seed is `grecialandia`); `parque-de-beisbol-jose-briceno` is a
 * Places ingest stub for the same stadium as seed `parque-jose-briceno`;
 * `cowork-cabarete` was an unverified “Blue Coworking” listing with no live
 * Maps/IG/site presence; `cacique-moncion` (Disco Restaurant Cacique) was
 * dropped from the North Coast catalog; others never got a listing.
 */
export const REMOVED_VENUE_SLUGS = new Set([
  "cafe-del-mar",
  "cabarete-bay",
  "cabarete-beach",
  "rafaella-s-studio",
  "cabarete-surf-school",
  "caleton-beach-club",
  "grecialand",
  "parque-de-beisbol-jose-briceno",
  // DR365 “Blue Coworking Cabarete” — no Maps place; IG 404; site 500; Co-Cabarete permanently closed.
  "cowork-cabarete",
  // Dropped with freestyle-catamaran-daily — one of many interchangeable snorkel boats.
  "freestyle-catamaran",
  // Disco Restaurant Cacique — removed from North Coast catalog.
  "cacique-moncion",
  // Editor dump — Paella POP Green One; keep El Pueblito beach kitchen only.
  "paella-pop-green-one",
  // Parked — SM stale since 2024; weekly nights unverified for 2026.
  "cheers-bar-sosua",
  // Google Maps permanently closed (Dec 2026) — Luis Ginebra disco bar.
  "luna-lounge-lcb",
  // Extra Casa Tuvà slug from this batch — catalog keeps casa-tuva-cabarete only.
  "casa-tuva-playa-dorada",
]);

/** Stub / alias slugs → canonical seed slug (301 on venue pages). */
export const VENUE_SLUG_REDIRECTS: Record<string, string> = {
  grecialand: "grecialandia",
  "parque-de-beisbol-jose-briceno": "parque-jose-briceno",
  // Misnamed AquaGym operator stub → club place (AquaGym is the swim program, not the venue).
  "aquagym-costambar": "los-mangos-costambar",
  // Casa Tuvà already existed as casa-tuva-cabarete; drop the extra slug.
  "casa-tuva-playa-dorada": "casa-tuva-cabarete",
};

/**
 * Removed area/out-of-scope venue URLs Google still crawls → 301 path
 * (no locale prefix). Prefer a city hub over a soft 404.
 */
export const REMOVED_VENUE_PATH_REDIRECTS: Record<string, string> = {
  "cabarete-bay": "/city/cabarete",
  "cabarete-beach": "/city/cabarete",
  "cabarete-surf-school": "/city/cabarete",
  "cafe-del-mar": "/city/cabarete",
  "caleton-beach-club": "/city/cabarete",
  "cowork-cabarete": "/city/cabarete",
  "rafaella-s-studio": "/city/cabarete",
  "cheers-bar-sosua": "/city/sosua",
  "freestyle-catamaran": "/city/puerto-plata",
  "cacique-moncion": "/city/puerto-plata",
  "paella-pop-green-one": "/city/puerto-plata",
  "luna-lounge-lcb": "/city/puerto-plata",
};

export function isRemovedVenueSlug(
  slug: string | undefined | null,
): boolean {
  const trimmed = slug?.trim();
  if (!trimmed) return false;
  return REMOVED_VENUE_SLUGS.has(trimmed);
}

/** Canonical venue slug when `slug` is a known stub redirect. */
export function resolveVenueSlugRedirect(
  slug: string | undefined | null,
): string | undefined {
  const trimmed = slug?.trim();
  if (!trimmed) return undefined;
  return VENUE_SLUG_REDIRECTS[trimmed];
}

/** City/hub path when `slug` is a removed venue (GSC soft 404). */
export function resolveRemovedVenuePathRedirect(
  slug: string | undefined | null,
): string | undefined {
  const trimmed = slug?.trim();
  if (!trimmed) return undefined;
  return REMOVED_VENUE_PATH_REDIRECTS[trimmed];
}

/** Map removed/alias venue slugs on events onto their canonical seed slug. */
export function canonicalizeVenueSlug(
  slug: string | undefined | null,
): string | undefined {
  const trimmed = slug?.trim();
  if (!trimmed) return undefined;
  return VENUE_SLUG_REDIRECTS[trimmed] ?? trimmed;
}

export function filterRemovedVenues<T extends { slug: string }>(
  venues: T[],
): T[] {
  return venues.filter((venue) => !isRemovedVenueSlug(venue.slug));
}
