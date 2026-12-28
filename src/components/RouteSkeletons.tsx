import { EventCardSkeleton } from "@/components/EventCardSkeleton";
import {
  CARD_GRID_CLASS,
  DETAIL_HERO_PHOTO_HEIGHT_CLASS,
  LIST_PARK_FILL_CLASS,
  PAGE_GUTTER_BLEED_CLASS,
  PAGE_GUTTER_CLASS,
  PAGE_SHELL_CLASS,
  PAGE_SHELL_DETAIL_CLASS,
  PAGE_WIDTH_CLASS,
  STICKY_CHROME_SURFACE_CLASS,
  VENUE_CARD_GRID_CLASS,
  VENUE_PLACE_CARD_HEIGHT_MOBILE_CLASS,
} from "@/lib/page-shell";

const PULSE = "motion-safe:animate-pulse";
const BAR = "rounded-lg bg-neutral-200/80 dark:bg-neutral-800/80";
const PILL = "rounded-full bg-neutral-200/80 dark:bg-neutral-800/80";

function CompactHeaderSkeleton({
  variant = "compact",
  flushBottom = false,
}: {
  variant?: "compact" | "detail";
  flushBottom?: boolean;
}) {
  const isDetail = variant === "detail";
  return (
    <div
      className={`sticky top-0 z-20 ${PAGE_GUTTER_BLEED_CLASS} ${STICKY_CHROME_SURFACE_CLASS} ${
        isDetail
          ? "py-2 mb-2"
          : `pt-2 ${flushBottom ? "pb-1.5 mb-0" : "pb-2 mb-6 md:mb-4"} md:py-1.5`
      }`}
      aria-hidden="true"
    >
      <div className={`flex items-center gap-2 ${PULSE}`}>
        <div className="flex min-w-0 flex-1 items-center gap-1.5">
          <div
            className={`${isDetail ? "h-9 w-9" : "h-11 w-11"} shrink-0 rounded-xl bg-neutral-200/80 dark:bg-neutral-800/80`}
          />
          <span className="mx-0.5 h-4 w-px shrink-0 bg-neutral-300 dark:bg-neutral-700" />
          <div className={`h-5 w-28 sm:w-36 ${BAR}`} />
        </div>
        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
          {isDetail ? <div className={`h-9 w-9 ${PILL}`} /> : null}
          <div className={`h-9 w-9 ${PILL}`} />
        </div>
      </div>
    </div>
  );
}

/**
 * Listing hubs: `/events`, `/category/[id]`, `/city/[slug]`, `/when/[range]`,
 * and city×category / city×when routes.
 */
export function ListingRouteSkeleton({
  showDesktopHero = false,
}: {
  /** Only `/when/*` hubs keep the desktop photo banner; category/city/events hide it. */
  showDesktopHero?: boolean;
}) {
  return (
    <main
      className="relative bg-background pb-6 dark:bg-transparent"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="sr-only">Loading</span>
      <div className={PAGE_SHELL_CLASS}>
        <CompactHeaderSkeleton variant="compact" flushBottom />

        {showDesktopHero ? (
          <div
            className={`relative mb-0 hidden min-h-[12.5rem] overflow-hidden sm:mb-5 sm:block sm:rounded-2xl bg-neutral-200/80 dark:bg-neutral-800/75 ${PULSE}`}
            aria-hidden="true"
          />
        ) : null}

        {/* Sticky time tabs + category pill strip */}
        <div
          className={`space-y-2.5 border-b border-neutral-200/70 py-3 dark:border-neutral-800/80 ${PULSE}`}
          aria-hidden="true"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 overflow-hidden">
              <div className={`h-9 w-16 ${PILL}`} />
              <div className={`h-9 w-20 ${PILL}`} />
              <div className={`h-9 w-24 ${PILL}`} />
              <div className={`h-9 w-24 ${PILL}`} />
            </div>
            <div className={`hidden h-9 w-24 sm:block ${PILL}`} />
          </div>
          <div className="flex items-center gap-2 overflow-hidden">
            {Array.from({ length: 6 }, (_, i) => (
              <div
                key={i}
                className={`h-8 shrink-0 ${i % 2 === 0 ? "w-24" : "w-20"} ${PILL}`}
              />
            ))}
          </div>
        </div>

        <div className={`pt-4 ${LIST_PARK_FILL_CLASS}`} aria-hidden="true">
          <div className={CARD_GRID_CLASS}>
            {Array.from({ length: 12 }, (_, i) => (
              <EventCardSkeleton key={i} view="cards" />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

/** Event detail (`/event/[id]`) and cruise loop detail. */
export function EventDetailSkeleton() {
  return (
    <div
      className="min-h-dvh bg-background pb-8 dark:bg-transparent"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="sr-only">Loading</span>
      <div className={PAGE_SHELL_DETAIL_CLASS}>
        <CompactHeaderSkeleton variant="detail" />

        <article
          className={`mt-0 w-full rounded-2xl bg-white shadow-md ring-1 ring-neutral-200/60 dark:bg-neutral-900 dark:ring-neutral-800 lg:grid lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-start ${PULSE}`}
          aria-hidden="true"
        >
          {/* Flyer / hero photo */}
          <div
            className={`relative overflow-hidden rounded-t-2xl bg-neutral-200/80 dark:bg-neutral-800/80 lg:rounded-t-none lg:rounded-l-2xl ${DETAIL_HERO_PHOTO_HEIGHT_CLASS}`}
          />

          {/* Event info column */}
          <div className="space-y-4 p-4 sm:p-6">
            <div className="flex flex-wrap gap-2">
              <div className={`h-6 w-24 ${PILL}`} />
              <div className={`h-6 w-20 ${PILL}`} />
            </div>

            <div className="space-y-2">
              <div className={`h-7 w-4/5 ${BAR}`} />
              <div className={`h-7 w-2/3 ${BAR}`} />
            </div>

            <div className="space-y-2.5 pt-1">
              <div className={`h-4 w-3/5 ${BAR}`} />
              <div className={`h-4 w-2/3 ${BAR}`} />
              <div className={`h-4 w-1/2 ${BAR}`} />
            </div>

            {/* Action buttons strip */}
            <div className="grid grid-cols-4 gap-2 pt-2">
              {Array.from({ length: 4 }, (_, i) => (
                <div
                  key={i}
                  className="h-14 rounded-xl bg-neutral-100 dark:bg-neutral-800/80"
                />
              ))}
            </div>

            {/* Description lines */}
            <div className="space-y-2 pt-2">
              <div className={`h-3.5 w-full ${BAR}`} />
              <div className={`h-3.5 w-11/12 ${BAR}`} />
              <div className={`h-3.5 w-4/5 ${BAR}`} />
              <div className={`h-3.5 w-3/4 ${BAR}`} />
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

/** Venue detail (`/venue/[slug]`). */
export function VenueDetailSkeleton() {
  return (
    <div
      className="min-h-dvh bg-background pb-8 dark:bg-transparent"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="sr-only">Loading</span>
      <div className={PAGE_SHELL_DETAIL_CLASS}>
        <CompactHeaderSkeleton variant="detail" />

        <div
          className={`lg:grid lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-start lg:gap-6 ${PULSE}`}
          aria-hidden="true"
        >
          {/* Left place card */}
          <div
            className={`mt-1 ${VENUE_PLACE_CARD_HEIGHT_MOBILE_CLASS} w-full overflow-hidden rounded-3xl bg-neutral-200/80 shadow-md ring-1 ring-neutral-200/70 dark:bg-neutral-800/80 dark:ring-neutral-800 lg:mt-0 lg:h-[calc(100dvh-var(--sticky-list-header-height,_3.5rem)-1.5rem)] lg:rounded-2xl`}
          />

          {/* Right details + schedule */}
          <div className="mt-5 space-y-5 lg:mt-0">
            <div className="space-y-2">
              <div className={`h-7 w-3/4 ${BAR}`} />
              <div className={`h-4 w-1/2 ${BAR}`} />
            </div>

            <div className="grid grid-cols-4 gap-2">
              {Array.from({ length: 4 }, (_, i) => (
                <div
                  key={i}
                  className="h-14 rounded-xl bg-neutral-100 dark:bg-neutral-800/80"
                />
              ))}
            </div>

            <div className="space-y-2">
              <div className={`h-3.5 w-full ${BAR}`} />
              <div className={`h-3.5 w-5/6 ${BAR}`} />
              <div className={`h-3.5 w-2/3 ${BAR}`} />
            </div>

            <div className="space-y-3 pt-2">
              <div className={`h-5 w-36 ${BAR}`} />
              <div className="grid grid-cols-3 gap-2.5">
                {Array.from({ length: 6 }, (_, i) => (
                  <EventCardSkeleton key={i} view="cards" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Venue directory (`/venues`). */
export function VenuesDirectorySkeleton() {
  return (
    <main
      className="relative bg-background pb-6 dark:bg-transparent"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="sr-only">Loading</span>
      <div className={PAGE_SHELL_CLASS}>
        <CompactHeaderSkeleton variant="compact" />

        <div className={`mb-5 space-y-2 ${PULSE}`} aria-hidden="true">
          <div className={`h-8 w-52 ${BAR}`} />
          <div className={`h-4 w-80 max-w-full ${BAR}`} />
        </div>

        {/* Letter nav strip */}
        <div
          className={`mb-6 flex flex-wrap justify-center gap-1.5 ${PULSE}`}
          aria-hidden="true"
        >
          {Array.from({ length: 14 }, (_, i) => (
            <div key={i} className={`h-8 w-8 rounded-md bg-neutral-200/75 dark:bg-neutral-800/75`} />
          ))}
        </div>

        <div className={VENUE_CARD_GRID_CLASS} aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <div
              key={i}
              className={`overflow-hidden rounded-2xl bg-white ring-1 ring-neutral-200/70 dark:bg-neutral-900 dark:ring-neutral-800 ${PULSE}`}
            >
              <div className="aspect-[16/10] w-full bg-neutral-200/80 dark:bg-neutral-800/80" />
              <div className="space-y-2 p-3">
                <div className={`h-4 w-3/4 ${BAR}`} />
                <div className={`h-3.5 w-1/2 ${BAR}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

/** Category directory (`/browse`). */
export function BrowseCategoriesSkeleton() {
  return (
    <main
      className="relative bg-background pb-6 dark:bg-transparent"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="sr-only">Loading</span>
      <div className={PAGE_SHELL_CLASS}>
        <CompactHeaderSkeleton variant="compact" />

        <div className={`mb-5 space-y-2 ${PULSE}`} aria-hidden="true">
          <div className={`h-7 w-44 ${BAR}`} />
          <div className={`h-4 w-72 max-w-full ${BAR}`} />
        </div>

        <div
          className={`grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 ${PULSE}`}
          aria-hidden="true"
        >
          {Array.from({ length: 12 }, (_, i) => (
            <div
              key={i}
              className="h-24 rounded-2xl bg-neutral-200/80 dark:bg-neutral-800/80"
            />
          ))}
        </div>
      </div>
    </main>
  );
}

/** Interactive map (`/map`). */
export function MapRouteSkeleton() {
  return (
    <div
      className="flex min-h-[100dvh] flex-col bg-neutral-100 dark:bg-neutral-950"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="sr-only">Loading</span>
      <header
        className={`${PAGE_WIDTH_CLASS} ${PAGE_GUTTER_CLASS} relative z-40 shrink-0 border-b border-neutral-200/80 bg-white/95 py-3 backdrop-blur-xl dark:border-neutral-800 dark:bg-neutral-950/95`}
        aria-hidden="true"
      >
        <div className={`flex items-center gap-2.5 sm:gap-3 ${PULSE}`}>
          <div className={`h-9 w-9 shrink-0 ${PILL}`} />
          <div className="flex flex-1 items-center gap-2 overflow-hidden">
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className={`h-8 w-24 shrink-0 ${PILL}`} />
            ))}
          </div>
        </div>
      </header>

      <div
        className={`relative min-h-0 flex-1 bg-neutral-200/60 dark:bg-neutral-900 ${PULSE}`}
        aria-hidden="true"
      >
        <div className="flex justify-center pt-3">
          <div className="h-10 w-64 rounded-full bg-white/85 shadow-sm ring-1 ring-neutral-200/70 dark:bg-neutral-800/90 dark:ring-white/10" />
        </div>
      </div>
    </div>
  );
}

/** Home (`/[locale]`) and locale-level fallback. */
export function HomeRouteSkeleton() {
  return (
    <div
      className="min-h-dvh bg-background pb-20 dark:bg-transparent"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="sr-only">Loading</span>
      <div className={PAGE_SHELL_CLASS} aria-hidden="true">
        {/* Top app header */}
        <div className={`flex items-center gap-3 pt-3 pb-4 lg:pb-5 ${PULSE}`}>
          <div className="h-14 w-14 rounded-2xl bg-neutral-200/80 dark:bg-neutral-800/80 sm:h-16 sm:w-16" />
          <div className="ml-auto flex items-center gap-2">
            <div className={`h-9 w-9 ${PILL}`} />
            <div className={`h-9 w-9 ${PILL}`} />
          </div>
        </div>

        {/* Hero banner */}
        <div
          className={`mb-6 h-48 w-full rounded-3xl bg-neutral-200/80 dark:bg-neutral-800/80 sm:h-60 ${PULSE}`}
        />

        {/* First rail */}
        <div className="space-y-3">
          <div className={`flex items-center justify-between ${PULSE}`}>
            <div className={`h-6 w-44 ${BAR}`} />
            <div className={`h-5 w-16 ${PILL}`} />
          </div>
          <div className={CARD_GRID_CLASS}>
            {Array.from({ length: 6 }, (_, i) => (
              <EventCardSkeleton key={i} view="cards" />
            ))}
          </div>
        </div>

        {/* Second rail */}
        <div className="mt-8 space-y-3">
          <div className={`flex items-center justify-between ${PULSE}`}>
            <div className={`h-6 w-40 ${BAR}`} />
            <div className={`h-5 w-16 ${PILL}`} />
          </div>
          <div className={CARD_GRID_CLASS}>
            {Array.from({ length: 6 }, (_, i) => (
              <EventCardSkeleton key={i} view="cards" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
