import type { ReactNode } from "react";
import { EventImage } from "@/components/EventImage";
import {
  getHomeHeroTagline,
  type CitySlug,
} from "@/lib/cities";
import type { Event } from "@/lib/types";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

interface PhotoHeroProps {
  dict: Dictionary;
  locale: Locale;
  /** Featured event for the photo plane; falls back to brand gradient if missing. */
  featuredEvent?: Event | null;
  /** Place name synced with the home city picker (city or North Coast). */
  placeName?: string;
  /** Active home area — drives the SEO H2 so it stays in sync with the select. */
  citySlug?: CitySlug | null;
  /** Overrides the city/region H2 (e.g. cruise-port copy). */
  tagline?: string;
  /** Overrides the featured-event photo (e.g. cruise-port hero). */
  imageSrc?: string | null;
  /** Replaces the static H1 place name — typically the city dropdown. */
  locationPicker?: ReactNode;
  /** Optional block under the tagline (unused on home — cruise lives with categories). */
  afterTagline?: ReactNode;
  /**
   * Copy only on the page background — cruise uses this without a photo stage.
   */
  bare?: boolean;
}

export function PhotoHero({
  dict,
  locale,
  featuredEvent = null,
  placeName,
  citySlug = null,
  tagline: taglineOverride,
  imageSrc = null,
  locationPicker,
  afterTagline,
  bare = false,
}: PhotoHeroProps) {
  const imageUrl =
    imageSrc?.trim() || featuredEvent?.imageUrl?.trim() || null;
  const heroPlace = placeName?.trim() || dict.hero.nearYou;
  const tagline =
    taglineOverride ??
    getHomeHeroTagline(locale, citySlug, dict.hero.regionTagline);

  // "Events on the" only for the North Coast region; cities and ports use "Events in".
  const isRegion = heroPlace === dict.cities.regionName;
  const eventsPrefix = isRegion ? dict.hero.events : dict.cities.eventsIn;

  return (
    <header className={bare ? "relative" : "relative mb-5 sm:-mx-6 lg:mx-0"}>
      {bare ? null : (
        <>
          {/* Photo plane — sm+ only; mobile keeps a full-width area select. */}
          <div className="absolute inset-0 hidden overflow-hidden sm:block sm:rounded-2xl">
            {imageUrl ? (
              <div className="absolute inset-0">
                <EventImage
                  key={imageUrl}
                  src={imageUrl}
                  alt=""
                  // Hidden on mobile (display:none) but still in the DOM — do not
                  // compete with first paint / logo LCP. Desktop fills in after text.
                  priority={false}
                  sizes="100vw"
                  className={
                    imageSrc
                      ? "object-cover object-[center_40%]"
                      : "object-cover"
                  }
                />
              </div>
            ) : (
              <div
                className="absolute inset-0 bg-gradient-to-br from-orange-500 via-rose-500 to-fuchsia-600"
                aria-hidden
              />
            )}

            {/* Light: bottom-heavy scrim — photo stays open at the top */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-neutral-950/78 via-neutral-950/40 via-40% to-neutral-950/10 dark:hidden"
              aria-hidden
            />
            {/* Light: soft brand tip under copy */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-rose-800/30 to-transparent dark:hidden"
              aria-hidden
            />

            {/* Dark: fuller wash for large white type */}
            <div
              className="absolute inset-0 hidden bg-gradient-to-t from-black/80 via-black/45 to-black/25 dark:block"
              aria-hidden
            />
          </div>
        </>
      )}

      <div
        className={
          bare
            ? "relative z-10 flex flex-col justify-start gap-3 pb-4 pt-5 sm:pb-5 sm:pt-8"
            : "relative z-10 flex flex-col justify-end gap-3 pb-1 pt-0.5 sm:min-h-[12.5rem] sm:px-6 sm:pb-5 sm:pt-8"
        }
      >
        <div className="@container min-w-0">
          <p
            className={`${bare ? "block" : "hidden sm:block"} text-xs font-bold uppercase tracking-[0.18em] ${
              bare
                ? "text-neutral-500 dark:text-neutral-400"
                : "text-white/80 [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]"
            }`}
          >
            {dict.seo.siteName}
          </p>
          <h1
            className={`mt-0 flex w-full max-w-full flex-nowrap items-baseline gap-x-1.5 whitespace-nowrap text-[1.5rem] font-extrabold leading-none sm:mt-1 sm:w-auto sm:gap-x-2 sm:text-[clamp(1.625rem,4.5vw,2.75rem)] sm:leading-[1.05]`}
          >
            <span
              className={`${bare ? "inline" : "hidden sm:inline"} shrink-0 ${
                bare
                  ? "text-neutral-950 dark:text-neutral-50"
                  : "text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.4)]"
              }`}
            >
              {eventsPrefix}{" "}
            </span>
            <span className="min-w-0 flex-1 sm:flex-none sm:shrink-0">
              {locationPicker ?? (
                <span className="bg-gradient-to-r from-orange-500 via-rose-500 to-fuchsia-500 bg-clip-text text-transparent sm:from-orange-300 sm:via-rose-300 sm:to-fuchsia-300">
                  {heroPlace}
                </span>
              )}
            </span>
          </h1>
          <h2
            key={tagline}
            className={`cruise-port-swap mt-2 max-w-xl text-copy font-medium ${
              bare
                ? "text-neutral-600 dark:text-neutral-300"
                : "text-white/90 [text-shadow:0_1px_2px_rgba(0,0,0,0.4)]"
            } ${bare ? "block" : "hidden sm:block"}`}
          >
            {tagline}
          </h2>
          {afterTagline ? (
            <div className={bare ? "block" : "hidden sm:block"}>{afterTagline}</div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
