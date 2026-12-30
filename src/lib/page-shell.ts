/**
 * Shared layout width tokens.
 *
 * Shells are fluid up to a soft ~1440px ceiling (Airbnb-ish density without
 * infinite stretch on ultrawide). Card grids use auto-fill so columns grow
 * inside that shell without a single tile ballooning full-width. Listing and
 * detail pages share the same max width so desktop columns line up.
 */

/** Soft desktop ceiling — wide enough for dense grids, not billboard-wide. */
export const PAGE_MAX_WIDTH_CLASS = "max-w-[90rem]";

/** Horizontal gutters — keep in sync with PAGE_GUTTER_BLEED_CLASS. */
export const PAGE_GUTTER_CLASS = "px-3.5 sm:px-5 lg:px-10";

/**
 * Sticky chrome that paints edge-to-edge within the shell: cancel gutter then
 * re-apply it so the blur/border spans the full content column.
 */
export const PAGE_GUTTER_BLEED_CLASS =
  "-mx-3.5 px-3.5 sm:-mx-5 sm:px-5 lg:-mx-10 lg:px-10";

/**
 * Sticky header / filter bar surface — hairline + whisper shadow so content
 * scrolling underneath stays visually separated without a heavy elevation.
 */
export const STICKY_CHROME_SURFACE_CLASS =
  "border-b border-neutral-200/90 bg-background/95 shadow-[0_1px_0_rgba(15,23,42,0.04),0_1px_3px_rgba(15,23,42,0.06)] backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-950/95 dark:shadow-[0_1px_0_rgba(255,255,255,0.06),0_1px_3px_rgba(0,0,0,0.35)]";

/**
 * Home header + discover bar band — warm newsletter wash so the top nav
 * sits with the page glow instead of a flat black slab.
 */
export const HOME_STICKY_CHROME_SURFACE_CLASS =
  "border-b border-orange-200/60 bg-gradient-to-br from-orange-50/95 via-[#fff7f0]/95 to-rose-50/90 shadow-[0_1px_0_rgba(249,115,22,0.08),0_8px_24px_-16px_rgba(244,63,94,0.28)] backdrop-blur-sm dark:border-orange-500/25 dark:from-[#2a1810]/95 dark:via-[#1c1410]/95 dark:to-[#1a1014]/95 dark:shadow-[0_1px_0_rgba(251,146,60,0.12),0_10px_28px_-16px_rgba(0,0,0,0.7)]";

/**
 * Sticky bottom action chrome (event detail Reminder/Calendar/Share/Save).
 * Upward shadow + top hairline; card-matching fill so it reads on the detail panel.
 */
export const STICKY_BOTTOM_CHROME_SURFACE_CLASS =
  "border-t border-neutral-200/90 bg-white/95 shadow-[0_-1px_0_rgba(15,23,42,0.04),0_-6px_16px_rgba(15,23,42,0.08)] backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/95 dark:shadow-[0_-1px_0_rgba(255,255,255,0.06),0_-6px_16px_rgba(0,0,0,0.35)]";

/** Listing / discovery — fluid inside the soft ceiling. */
export const PAGE_SHELL_CLASS = `relative mx-auto w-full min-w-0 ${PAGE_MAX_WIDTH_CLASS} ${PAGE_GUTTER_CLASS}`;

/** Footer / bottom-nav width (callers add gutters). */
export const PAGE_WIDTH_CLASS = `mx-auto w-full ${PAGE_MAX_WIDTH_CLASS}`;

/** Event/venue/cruise detail — same desktop width as home, no outer framed panel. */
export const PAGE_SHELL_DETAIL_CLASS = `relative mx-auto w-full ${PAGE_MAX_WIDTH_CLASS} ${PAGE_GUTTER_CLASS}`;

/**
 * Section-title text fill (orange→rose→fuchsia).
 * Same stops as the home place select so titles match the picker.
 * Dark: softer 300s for contrast on black.
 */
export const BRAND_GRADIENT_TEXT_CLASS =
  "bg-gradient-to-r from-orange-500 via-rose-500 to-fuchsia-500 bg-clip-text text-transparent dark:from-orange-300 dark:via-rose-300 dark:to-fuchsia-300";

/** Listing section titles — Happening today, Trending, Our picks, etc. */
export const SECTION_TITLE_CLASS = `text-section font-extrabold lg:text-[1.9rem] lg:leading-[1.15] ${BRAND_GRADIENT_TEXT_CLASS}`;

/**
 * Weekend day separators — ~2/3 the section-title scale, same gradient.
 * Keep on an inline/fit-width element so bg-clip isn’t stretched across the row.
 */
export const DAY_GROUP_TITLE_CLASS = `text-[1rem] leading-tight font-extrabold lg:text-[1.25rem] lg:leading-[1.15] ${BRAND_GRADIENT_TEXT_CLASS}`;

/**
 * Venue place-card on mobile: `min(68svh, 36rem)`. Use `svh` (not `dvh`) so
 * the photo does not grow when mobile browser chrome hides on scroll.
 * Directions row under the photo is 2.75rem (`min-h-11`); event detail heroes
 * match the photo area (card minus that row).
 * Desktop: fill the remaining viewport under the sticky header (same as
 * venue place-card) and stick while longer detail copy scrolls beside it.
 *
 * Keep these as full class strings. Tailwind only emits classes it can read
 * in source — building them with template interpolation drops the height.
 */
export const DETAIL_HERO_PHOTO_HEIGHT_MOBILE_CLASS =
  "h-[calc(min(68svh,36rem)-2.75rem)]";

export const DETAIL_HERO_PHOTO_HEIGHT_CLASS =
  "h-[calc(min(68svh,36rem)-2.75rem)] lg:h-[calc(100dvh-var(--sticky-list-header-height,_0px)-1.5rem)]";

/** Venue place-card height on mobile — keep in sync with DETAIL_HERO_PHOTO_* above. */
export const VENUE_PLACE_CARD_HEIGHT_MOBILE_CLASS = "h-[min(68svh,36rem)]";

/**
 * Event discovery grids — Dexter-dense poster tiles: 3 cols on phones, then
 * as many ~148px tracks as fit from `xl`. Underscore in `1fr` keeps the
 * arbitrary value valid in Tailwind; `auto-fill` keeps empty tracks so sparse
 * lists stay tile-sized instead of stretching billboard-wide.
 * Truncated lists fill leftover cells with extra events (`fillCardGridPage`);
 * “More events” is a full-width bar on the next row (`col-span-full`).
 */
export const CARD_GRID_CLASS =
  "grid grid-cols-3 items-stretch gap-2.5 xl:grid-cols-[repeat(auto-fill,minmax(148px,_1fr))] xl:gap-2.5";

/**
 * Venue directory — wider landscape tiles + room for title/copy under the photo.
 */
export const VENUE_CARD_GRID_CLASS =
  "grid grid-cols-2 items-stretch gap-[26px] xl:grid-cols-[repeat(auto-fill,minmax(220px,_1fr))] xl:gap-[26px]";

/**
 * List body under sticky header + time tabs. Keeps document tall enough that
 * `scrollToListTop` can park filters at the same Y on every time tab — short
 * desktop tabs used to clamp to different maxScroll positions.
 * 5.5rem ≈ sticky filter bar (tabs + chips).
 */
export const LIST_PARK_FILL_CLASS =
  "min-h-[calc(100dvh-var(--sticky-list-header-height,3.5rem)-5.5rem)]";

/** Full-row control under a complete card grid (More events). */
export const CARD_GRID_FULL_ROW_CLASS = "col-span-full w-full";
