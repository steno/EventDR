"use client";

import {
  memo,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, CircleAlert, Calendar, Clock } from "lucide-react";
import { EventImage } from "@/components/EventImage";
import { EventCardPlaceholder } from "@/components/EventCardPlaceholder";
import { EventStatusBadge } from "@/components/EventStatusBadge";
import { FeatureSpecialModal } from "@/components/FeatureSpecialModal";
import { ChristmasDecor } from "@/components/ChristmasDecor";
import { HalloweenSpiders } from "@/components/HalloweenSpiders";
import { HomeAlerts } from "@/components/HomeAlerts";
import { HorizontalRailScrollCue } from "@/components/HorizontalRailScrollCue";
import { IntentLink, warmRoutesIdle } from "@/components/IntentLink";
import {
  SNAP_RAIL_PEEK_CLASS,
  useHorizontalScrollHints,
} from "@/hooks/useHorizontalScrollHints";
import { useLiveStatusDisplay } from "@/hooks/useLiveStatusDisplay";
import type { HomeAlert } from "@/lib/alerts";
import type { Event } from "@/lib/types";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { TimeRange } from "@/lib/filters";
import { eventDetailPath, rememberReturnPath } from "@/lib/event-navigation";
import { formatEventDateRange } from "@/lib/format-date";
import { formatEventTimeForList } from "@/lib/event-time-display";
import {
  getTodayHighlightEvents,
  HOME_TODAY_LIMIT,
} from "@/lib/home-layout";
import { getEventCardObjectPosition } from "@/lib/event-images";
import { SECTION_TITLE_CLASS } from "@/lib/page-shell";

function chunkPairs<T>(items: T[]): T[][] {
  const slides: T[][] = [];
  for (let i = 0; i < items.length; i += 2) {
    slides.push(items.slice(i, i + 2));
  }
  return slides;
}

/** Largest full-row count; if fewer cards than columns, show them all. */
function fullRowCap(count: number, cols: number): number {
  if (count <= 0 || cols <= 0) return 0;
  if (count < cols) return count;
  return Math.floor(count / cols) * cols;
}

/**
 * Hide cards that would leave an incomplete desktop grid row. Mobile peek
 * rails keep every card (`max-sm`).
 */
function desktopOverflowClass(
  index: number,
  smCap: number,
  xlCap: number,
): string {
  if (index < smCap && index < xlCap) return "";
  if (index < smCap && index >= xlCap) return "xl:hidden";
  if (index < xlCap && index >= smCap) return "max-sm:block hidden xl:block";
  return "max-sm:block hidden";
}

interface TodayHighlightsProps {
  events: Event[];
  locale: Locale;
  dict: Dictionary;
  /**
   * Visible card cap. Pass `null` to show every event.
   * Today’s specials use {@link HOME_SPECIALS_LIMIT} (4) + see-all.
   * Default: {@link HOME_TODAY_LIMIT}.
   */
  limit?: number | null;
  /** Skip events already featured elsewhere on the home page (e.g. photo hero). */
  excludeEventIds?: string[];
  /** Override “More today” destination (e.g. city page when a zone is picked). */
  seeAllHref?: string;
  /** Override the see-all pill label (defaults to “More today”). */
  seeAllLabel?: string;
  /** Return path when opening a highlight (keeps home area). */
  returnTo?: string;
  returnTitle?: string | null;
  /** When true, `events` is already today’s sorted highlight list. */
  prefiltered?: boolean;
  /** Know-before-you-go notices, opened from a labeled chip next to the title. */
  alerts?: HomeAlert[];
  /** Override the section heading (e.g. cruise “Fits before you sail”). */
  title?: string;
  /** Extra line under each highlight card, keyed by event id. */
  notes?: Record<string, string>;
  /** Hide the “More today” link (used when the rest of the list is on-page). */
  hideSeeAll?: boolean;
  /** Live-status label context for cards (default today). */
  listTimeRange?: TimeRange;
  /** Show calendar date on cards (Coming up + Recently added). */
  showDate?: boolean;
  /**
   * When exactly one highlight is shown, add a paid “feature your event”
   * promo on `sm+` beside it on the story 3-up track (not a half-width
   * stretch). Mobile keeps a single event card. Used on Today's specials.
   */
  featurePromo?: boolean;
  /**
   * Mobile snap rail: two cards side-by-side per slide. From `sm` the
   * multi-column grid unwraps each pair (`sm:contents`). Portrait aspect is
   * kept on desktop with a denser grid so these rails stay distinct from
   * landscape Coming up / Today. Use `denseDesktop` for a Shorts-style row
   * (Recently added) vs a slightly roomier Weekend grid.
   */
  mobilePairSlides?: boolean;
  /**
   * Portrait pair rails only: pack 5 cards per row on `xl` (Weekend +
   * Recently added) so one full dense row feeds the More link instead of
   * wrapping into an incomplete second row.
   */
  denseDesktop?: boolean;
  /**
   * When pair slides leave an odd leftover card, fill the empty half with an
   * “add your event” CTA (also fills a missing desktop grid cell when needed).
   */
  onAddEvent?: () => void;
  /**
   * Story rail (36:49 on phones, 2:3 on sm+) — used for Today's specials so
   * every area home gets tall flyer cards, distinct from landscape rails.
   */
  storyCards?: boolean;
  /** Hang decorative spiders into the card rail (Halloween home section). */
  hangingSpiders?: boolean;
  /** Hang decorative Santas + snow into the card rail (Christmas home section). */
  hangingChristmas?: boolean;
  /**
   * Keep every card on a horizontal snap rail at all breakpoints (no desktop
   * grid truncation / More link). Pair rails still use 2-up slides on phones;
   * from `sm` cards unwrap into a dense portrait peek scroll.
   */
  scrollAll?: boolean;
  /** Control left of the section title (e.g. home area picker). */
  headerStart?: ReactNode;
  /** Control on the right of the title row (e.g. cruise ship pill). */
  headerAction?: ReactNode;
}

function TodayHighlightCard({
  event,
  locale,
  dict,
  returnTo,
  returnTitle,
  pending,
  dimmed,
  onNavigate,
  note,
  listTimeRange,
  showDate,
  layout = "grid",
}: {
  event: Event;
  locale: Locale;
  dict: Dictionary;
  returnTo?: string;
  returnTitle?: string | null;
  pending: boolean;
  dimmed: boolean;
  onNavigate: () => void;
  note?: string;
  listTimeRange?: TimeRange;
  showDate?: boolean;
  /** Pair = 2-up row; story = 36:49 specials; grid = 4-up tile. */
  layout?: "pair" | "story" | "grid";
}) {
  const href = eventDetailPath(locale, event.id);
  const liveDisplay = useLiveStatusDisplay(event, dict, {
    listTimeRange: listTimeRange ?? "today",
  });
  const liveStatus = liveDisplay?.status ?? null;
  const liveStatusLabel = liveDisplay?.label ?? null;
  const dateLabel = showDate
    ? formatEventDateRange(event.date, locale, {
        endDate: event.endDate,
        short: true,
      })
    : null;
  const timeLabel = formatEventTimeForList(event.time, {
    recurrence: event.recurrence,
    allDayLabel: dict.events.allDay,
  });
  const metaTitle =
    dateLabel && timeLabel.full && timeLabel.full !== timeLabel.display
      ? `${dateLabel} · ${timeLabel.full}`
      : dateLabel && timeLabel.display
        ? `${dateLabel} · ${timeLabel.display}`
        : timeLabel.full !== timeLabel.display
          ? timeLabel.full
          : undefined;
  const imageSizes =
    layout === "pair"
      ? "(max-width: 640px) 44vw, (max-width: 1280px) 33vw, 20vw"
      : layout === "story"
        ? "(max-width: 640px) 72vw, (max-width: 1280px) 33vw, 28vw"
        : "(max-width: 640px) 88vw, (max-width: 1024px) 50vw, 25vw";
  const titleClass =
    layout === "pair"
      ? "line-clamp-2 font-sans text-base font-extrabold leading-snug tracking-[0.01em] text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.55)] sm:text-lg xl:text-xl"
      : layout === "story"
        ? "line-clamp-2 font-sans text-xl font-extrabold leading-snug tracking-[0.01em] text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.55)] sm:text-xl xl:text-2xl"
        : "line-clamp-2 font-sans text-xl font-extrabold leading-snug tracking-[0.01em] text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.55)] sm:text-xl xl:text-lg";
  const metaClass =
    layout === "pair"
      ? "inline-flex min-w-0 max-w-full flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs font-medium text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.45)] sm:gap-x-1.5 sm:text-sm"
      : layout === "story"
        ? "inline-flex min-w-0 max-w-full flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.45)] sm:text-base"
        : "inline-flex min-w-0 max-w-full flex-wrap items-center gap-x-1.5 gap-y-0.5 text-sm font-medium text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.45)] sm:text-sm";
  const overlayPad =
    layout === "pair"
      ? "gap-1 p-2.5 sm:gap-1 sm:p-3.5 xl:p-4"
      : layout === "story"
        ? "gap-1.5 p-3.5 sm:p-4"
        : "gap-1.5 p-4 sm:p-3.5 xl:p-4";
  // Keep mobile aspect ratios on desktop so rails stay visually mixed
  // (portrait Weekend / Recently added vs landscape Coming up / Today).
  const mediaAspectClass =
    layout === "pair"
      ? "aspect-[4/5]"
      : layout === "story"
        ? "aspect-[36/49] sm:aspect-[2/3]"
        : "aspect-[16/10] sm:aspect-[3/2]";

  return (
    <article
      className={`group relative min-w-0 overflow-hidden rounded-xl bg-neutral-100 ring-1 transition-[box-shadow,transform,opacity,ring-color] duration-300 ease-out cursor-pointer dark:bg-neutral-950 ${
        pending
          ? "scale-[0.985] ring-2 ring-orange-500/80 shadow-[0_12px_32px_-16px_rgba(251,146,60,0.45)] dark:ring-orange-400/70"
          : dimmed
            ? "opacity-45 ring-black/5 dark:ring-white/10"
            : "ring-black/5 hover:ring-orange-400/50 active:scale-[0.99] active:ring-2 active:ring-orange-500/80 dark:ring-white/10 dark:hover:ring-orange-600/50 dark:active:ring-orange-400/70"
      }`}
      aria-busy={pending || undefined}
    >
      <IntentLink
        href={href}
        onClick={() => {
          onNavigate();
          rememberReturnPath(returnTo ?? `/${locale}`, returnTitle);
        }}
        className={`relative block w-full overflow-hidden touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 rounded-xl ${mediaAspectClass}`}
      >
        {event.imageUrl ? (
          <div className="absolute inset-0">
            <EventImage
              src={event.imageUrl}
              alt=""
              sizes={imageSizes}
              priority={false}
              className={`object-cover card-media-zoom ${getEventCardObjectPosition(event.id)}`}
            />
          </div>
        ) : (
          <div
            className="absolute inset-0 bg-gradient-to-br from-orange-500 via-rose-500 to-fuchsia-600"
            aria-hidden
          />
        )}

        {pending ? (
          <div
            className="pointer-events-none absolute inset-0 bg-orange-500/10"
            aria-hidden
          />
        ) : null}

        {liveStatusLabel && liveStatus ? (
          // Top-left — bottom-left collides with flyer type (e.g. DOMINICAN on Voyvoy).
          <div className="pointer-events-none absolute left-2 top-2 z-[3]">
            <EventStatusBadge
              label={liveStatusLabel}
              status={liveStatus}
              surface="onMedia"
            />
          </div>
        ) : null}

        {/*
          Dexter peek: hover meta on fine pointers; image-only on touch.
          Title stays in the document (sr-only) for SEO — not aria-hidden.
        */}
        <div
          className={`
            [@media(hover:none)]:sr-only
            [@media(hover:hover)_and_(pointer:fine)]:pointer-events-none
            [@media(hover:hover)_and_(pointer:fine)]:absolute
            [@media(hover:hover)_and_(pointer:fine)]:inset-x-0
            [@media(hover:hover)_and_(pointer:fine)]:bottom-0
            [@media(hover:hover)_and_(pointer:fine)]:z-[4]
            [@media(hover:hover)_and_(pointer:fine)]:flex
            [@media(hover:hover)_and_(pointer:fine)]:flex-col
            [@media(hover:hover)_and_(pointer:fine)]:bg-gradient-to-t
            [@media(hover:hover)_and_(pointer:fine)]:from-black/95
            [@media(hover:hover)_and_(pointer:fine)]:via-black/70
            [@media(hover:hover)_and_(pointer:fine)]:to-transparent
            [@media(hover:hover)_and_(pointer:fine)]:opacity-0
            [@media(hover:hover)_and_(pointer:fine)]:translate-y-1.5
            [@media(hover:hover)_and_(pointer:fine)]:transition-[opacity,translate]
            [@media(hover:hover)_and_(pointer:fine)]:duration-300
            [@media(hover:hover)_and_(pointer:fine)]:ease-out
            [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100
            [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-y-0
            [@media(hover:hover)_and_(pointer:fine)]:group-focus-within:opacity-100
            [@media(hover:hover)_and_(pointer:fine)]:group-focus-within:translate-y-0
            ${overlayPad}
          `}
        >
          <h3 className={titleClass}>{event.title}</h3>
          {(dateLabel || timeLabel.display) && (
            <p className={metaClass} title={metaTitle}>
              {dateLabel ? (
                <span className="inline-flex min-w-0 items-center gap-1.5">
                  <Calendar
                    className={
                      layout === "pair"
                        ? "h-3.5 w-3.5 shrink-0"
                        : "h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
                    }
                    aria-hidden
                  />
                  <span className="truncate">{dateLabel}</span>
                </span>
              ) : null}
              {timeLabel.display ? (
                <span className="inline-flex min-w-0 items-center gap-1.5">
                  <Clock
                    className={
                      layout === "pair"
                        ? "h-3.5 w-3.5 shrink-0"
                        : "h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
                    }
                    aria-hidden
                  />
                  <span className="truncate">{timeLabel.display}</span>
                </span>
              ) : null}
            </p>
          )}
          {note ? (
            <p className="text-xs font-semibold text-orange-200 [text-shadow:0_1px_2px_rgba(0,0,0,0.45)] sm:text-sm">
              {note}
            </p>
          ) : null}
        </div>
      </IntentLink>
    </article>
  );
}

const TodayHighlightsComponent = ({
  events,
  locale,
  dict,
  limit = HOME_TODAY_LIMIT,
  excludeEventIds = [],
  seeAllHref,
  seeAllLabel,
  returnTo,
  returnTitle,
  prefiltered = false,
  alerts = [],
  title,
  notes,
  hideSeeAll = false,
  listTimeRange = "today",
  showDate = false,
  featurePromo = false,
  mobilePairSlides = false,
  denseDesktop = false,
  storyCards = false,
  hangingSpiders = false,
  hangingChristmas = false,
  scrollAll = false,
  onAddEvent,
  headerStart,
  headerAction,
}: TodayHighlightsProps) => {
  const router = useRouter();
  const railRef = useRef<HTMLDivElement>(null);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [featureOpen, setFeatureOpen] = useState(false);
  const excludeSet = useMemo(() => new Set(excludeEventIds), [excludeEventIds]);
  const todayEvents = useMemo(() => {
    const base = prefiltered ? events : getTodayHighlightEvents(events);
    return base.filter((event) => !excludeSet.has(event.id));
  }, [events, excludeSet, prefiltered]);
  const visibleEvents =
    limit == null || scrollAll ? todayEvents : todayEvents.slice(0, limit);
  const count = visibleEvents.length;
  const showFeaturePromo = count === 1 && featurePromo;
  // scrollAll keeps one card per snap (Christmas-sized portrait) so every
  // fest night stays on the home rail — no pair-chunk / desktop grid hide.
  const usePairSlides =
    !scrollAll &&
    !storyCards &&
    mobilePairSlides &&
    !showFeaturePromo &&
    count >= 2;
  const pairSlides = useMemo(
    () => (usePairSlides ? chunkPairs(visibleEvents) : null),
    [usePairSlides, visibleEvents],
  );
  /** Odd leftover on a 2-up slide — pad with add-event on mobile only. */
  const padOddPair = Boolean(onAddEvent) && usePairSlides && count % 2 === 1;
  const hasMore = limit != null && !scrollAll && todayEvents.length > limit;
  const allTodayHref = seeAllHref ?? `/${locale}/when/today`;
  const sectionLabel = title ?? dict.events.happeningToday;
  const cardLayout: "pair" | "story" | "grid" = storyCards
    ? "story"
    : scrollAll || usePairSlides || (!showFeaturePromo && count === 2)
      ? "pair"
      : "grid";
  // Portrait rails (Weekend / Recently added): always use the dense track
  // (3→5) so a short list stays compact — never stretch 2 cards to half-width.
  // Landscape Coming up / Today stay 2→4. Story specials sit between.
  // Story specials: always reserve a 3-up track on desktop so 1–2 flyers
  // (and the single-special feature promo) stay tile-sized — never half-width
  // on desktop/TV. Promo is hidden on phones.
  const pairXlCols = denseDesktop ? 5 : 4;
  const storyDesktopCols = 3;
  const smCols = storyCards
    ? storyDesktopCols
    : count === 1
      ? 1
      : cardLayout === "pair"
        ? 3
        : count === 2
          ? 2
          : count === 3
            ? 3
            : 2;
  const xlCols = storyCards
    ? storyDesktopCols
    : count === 1
      ? 1
      : cardLayout === "pair"
        ? pairXlCols
        : count === 2
          ? 2
          : count === 3
            ? 3
            : 4;
  const gridColsClass =
    cardLayout === "pair"
      ? denseDesktop
        ? "sm:grid-cols-3 xl:grid-cols-5"
        : "sm:grid-cols-3 xl:grid-cols-4"
      : storyCards
        ? "sm:grid-cols-3"
        : count === 2
          ? "sm:grid-cols-2"
          : count === 3
            ? "sm:grid-cols-3"
            : "sm:grid-cols-2 xl:grid-cols-4";
  /**
   * Story specials with 4+: keep a single row (max 4 visible) and scroll —
   * wrapping leaves an empty second row on desktop. `scrollAll` keeps every
   * fest / series card on the same horizontal rail (no grid truncation).
   */
  const desktopScrollRail =
    scrollAll || (storyCards && !showFeaturePromo && count > 3);
  /** Event cards + optional feature-promo cell already on the story track. */
  const storyOccupied = count + (showFeaturePromo ? 1 : 0);
  /** Story specials on a 3-up desktop track — fill leftover cells with add-event. */
  const storyAddPads =
    storyCards &&
    onAddEvent &&
    !desktopScrollRail &&
    count > 0 &&
    storyOccupied < storyDesktopCols
      ? storyDesktopCols - storyOccupied
      : 0;
  /** Dense portrait peeks — phone ~2-up Christmas size; sm 3 / xl 5. */
  const pairScrollPeekClass = denseDesktop
    ? "w-[calc((100%-26px)/2)] sm:w-[calc((100%-52px)/3)] xl:w-[calc((100%-104px)/5)]"
    : "w-[calc((100%-26px)/2)] sm:w-[calc((100%-52px)/3)] xl:w-[calc((100%-78px)/4)]";
  /** Story specials: phone peek ~72%; mid = 2-up; xl = 4-up on the scroll rail. */
  const peekClass = scrollAll
    ? pairScrollPeekClass
    : storyCards
      ? desktopScrollRail
        ? "w-[72%] sm:w-[calc((100%-26px)/2)] xl:w-[calc((100%-78px)/4)]"
        : "w-[72%]"
      : SNAP_RAIL_PEEK_CLASS;
  // Never leave an incomplete desktop grid row — hide overflow, show More.
  // Scroll rails and the single+promo layout already fill without gaps.
  const smCap =
    desktopScrollRail || showFeaturePromo ? count : fullRowCap(count, smCols);
  const xlCap =
    desktopScrollRail || showFeaturePromo ? count : fullRowCap(count, xlCols);
  const truncatesDesktop = count > smCap || count > xlCap;
  const showMoreLink =
    !hideSeeAll && !scrollAll && (hasMore || truncatesDesktop);
  // Promo is desktop-only — mobile rail is just the one event card.
  const railItemCount = pairSlides ? pairSlides.length : count;
  const {
    activeIndex,
    canScrollLeft,
    canScrollRight,
    onScroll: onRailScroll,
    scrollToIndex,
  } = useHorizontalScrollHints(railRef, railItemCount);

  const highlightHrefs = useMemo(
    () => visibleEvents.map((event) => eventDetailPath(locale, event.id)),
    [visibleEvents, locale],
  );

  // Prebuild See-all + detail RSC payloads while the user is still on home —
  // mobile has no hover, so intent-only prefetch is too late for the first tap.
  useEffect(() => {
    const detailLimit =
      limit == null
        ? highlightHrefs.length
        : Math.min(limit, highlightHrefs.length);
    return warmRoutesIdle(
      router,
      [allTodayHref, ...highlightHrefs.slice(0, detailLimit)],
      detailLimit + 1,
    );
  }, [allTodayHref, highlightHrefs, limit, router]);

  // Keep a chrome-only section when home passes area/ship controls with no cards.
  if (
    count === 0 &&
    alerts.length === 0 &&
    !headerStart &&
    !headerAction
  ) {
    return null;
  }

  const showScrollArrows =
    desktopScrollRail && (canScrollLeft || canScrollRight);
  const showSectionTitle = count > 0;
  const chromeOnly = count === 0;

  return (
    <section className={chromeOnly ? "mb-4" : "mb-6"}>
      {/* Mobile: area picker (+ ship) on its own row above the title line. */}
      {headerStart ? (
        <div className="mb-2 flex w-full items-center px-1 sm:hidden">
          {headerStart}
        </div>
      ) : null}
      <div
        className={`flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-1 ${
          chromeOnly ? "mb-0" : "mb-3"
        }`}
      >
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-2">
          {headerStart ? (
            <div className="hidden min-w-0 sm:block">{headerStart}</div>
          ) : null}
          {showSectionTitle ? (
            // Never truncate gradient titles — `truncate` + bg-clip-text can
            // blank the label entirely (ES/FR longer strings especially).
            <h2 className={`${SECTION_TITLE_CLASS} max-w-full shrink-0`}>
              {sectionLabel}
            </h2>
          ) : null}
          {alerts.length > 0 && (
            <button
              type="button"
              onClick={() => setAlertsOpen(true)}
              className={`inline-flex max-w-full items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold tracking-wide ring-1 transition-colors touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${
                alerts.some((alert) => alert.kind === "closure")
                  ? "bg-rose-50 text-rose-800 ring-rose-200/90 hover:bg-rose-100 dark:bg-rose-500/20 dark:text-rose-100 dark:ring-rose-400/35 dark:hover:bg-rose-500/30"
                  : "bg-amber-50 text-amber-800 ring-amber-200/90 hover:bg-amber-100 dark:bg-amber-500/20 dark:text-amber-100 dark:ring-amber-400/35 dark:hover:bg-amber-500/30"
              }`}
              aria-expanded={alertsOpen}
              aria-haspopup="dialog"
            >
              <CircleAlert className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span className="truncate">{dict.alerts.title}</span>
            </button>
          )}
        </div>
        <div className="flex shrink-0 items-center justify-end gap-2">
          {headerAction ? <div className="contents">{headerAction}</div> : null}
          {showScrollArrows ? (
            <div className="hidden items-center gap-1 sm:flex">
              <button
                type="button"
                onClick={() => scrollToIndex(Math.max(activeIndex - 1, 0))}
                disabled={!canScrollLeft}
                aria-label={dict.events.scrollSpecialsPrev}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 ring-1 ring-black/5 transition-colors touch-manipulation hover:bg-orange-50 hover:text-orange-600 disabled:pointer-events-none disabled:opacity-35 dark:bg-neutral-900 dark:text-neutral-200 dark:ring-white/10 dark:hover:bg-orange-950/50 dark:hover:text-orange-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() =>
                  scrollToIndex(Math.min(activeIndex + 1, railItemCount - 1))
                }
                disabled={!canScrollRight}
                aria-label={dict.events.scrollSpecialsNext}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 ring-1 ring-black/5 transition-colors touch-manipulation hover:bg-orange-50 hover:text-orange-600 disabled:pointer-events-none disabled:opacity-35 dark:bg-neutral-900 dark:text-neutral-200 dark:ring-white/10 dark:hover:bg-orange-950/50 dark:hover:text-orange-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
              >
                <ChevronRight className="h-4 w-4" aria-hidden />
              </button>
            </div>
          ) : null}
          {showMoreLink ? (
            <IntentLink
              href={allTodayHref}
              eagerWarm
              pendingFeedback
              className="inline-flex items-center gap-0.5 rounded-full bg-orange-50 px-3 py-1.5 text-base font-bold text-orange-600 transition-[transform,box-shadow,background-color] duration-300 ease-out touch-manipulation [-webkit-tap-highlight-color:transparent] hover:bg-orange-100 dark:bg-orange-950/50 dark:hover:bg-orange-950/70"
            >
              {seeAllLabel ?? dict.events.seeAllToday}
              <ChevronRight className="h-4 w-4" aria-hidden />
            </IntentLink>
          ) : null}
        </div>
      </div>

      {count > 0 && (
        <div className="relative isolate">
          {hangingSpiders ? (
            <HalloweenSpiders className="halloween-spiders--rail" />
          ) : null}
          {hangingChristmas ? (
            <ChristmasDecor className="christmas-decor--rail" />
          ) : null}
          <div
            ref={railRef}
            onScroll={onRailScroll}
            className={
              desktopScrollRail
                ? "flex snap-x snap-mandatory gap-[26px] overflow-x-auto pb-0.5 scrollbar-hide"
                : `flex snap-x snap-mandatory gap-[26px] overflow-x-auto pb-0.5 scrollbar-hide sm:grid sm:items-stretch sm:gap-[26px] sm:overflow-visible sm:pb-0 sm:snap-none ${gridColsClass}`
            }
            aria-label={sectionLabel}
          >
            {pairSlides
              ? pairSlides.map((pair, pairIndex) => (
                  <div
                    key={pair.map((event) => event.id).join(":")}
                    data-snap-slide
                    className={`${peekClass} grid shrink-0 snap-start grid-cols-2 gap-[26px] sm:contents`}
                  >
                    {pair.map((event, pairOffset) => {
                      const index = pairIndex * 2 + pairOffset;
                      return (
                        <div
                          key={event.id}
                          className={`min-w-0 sm:w-auto sm:min-w-0 sm:shrink ${desktopOverflowClass(index, smCap, xlCap)}`}
                        >
                          <TodayHighlightCard
                            event={event}
                            locale={locale}
                            dict={dict}
                            returnTo={returnTo}
                            returnTitle={returnTitle}
                            pending={pendingId === event.id}
                            dimmed={pendingId != null && pendingId !== event.id}
                            onNavigate={() => setPendingId(event.id)}
                            note={notes?.[event.id]}
                            listTimeRange={listTimeRange}
                            showDate={showDate}
                            layout={cardLayout}
                          />
                        </div>
                      );
                    })}
                    {padOddPair && pair.length === 1 && onAddEvent ? (
                      <div className="min-w-0 sm:hidden">
                        <EventCardPlaceholder
                          title={dict.events.yourEventHereTitle}
                          label={dict.events.yourEventHereGeneric}
                          onClick={onAddEvent}
                          mediaAspectClass="aspect-[4/5]"
                        />
                      </div>
                    ) : null}
                  </div>
                ))
              : visibleEvents.map((event, index) => (
                  <div
                    key={event.id}
                    data-snap-slide
                    className={
                      count === 1 && !scrollAll
                        ? "w-full shrink-0 snap-start sm:w-auto sm:min-w-0 sm:shrink"
                        : desktopScrollRail
                          ? `${peekClass} shrink-0 snap-start`
                          : `${peekClass} shrink-0 snap-start sm:w-auto sm:min-w-0 sm:shrink ${desktopOverflowClass(index, smCap, xlCap)}`
                    }
                  >
                    <TodayHighlightCard
                      event={event}
                      locale={locale}
                      dict={dict}
                      returnTo={returnTo}
                      returnTitle={returnTitle}
                      pending={pendingId === event.id}
                      dimmed={pendingId != null && pendingId !== event.id}
                      onNavigate={() => setPendingId(event.id)}
                      note={notes?.[event.id]}
                      listTimeRange={listTimeRange}
                      showDate={showDate}
                      layout={cardLayout}
                    />
                  </div>
                ))}
            {showFeaturePromo ? (
              <div
                data-snap-slide
                className="hidden min-w-0 sm:block sm:w-auto sm:min-w-0 sm:shrink"
              >
                <EventCardPlaceholder
                  title={dict.events.featureSpecialTitle}
                  label={dict.events.featureSpecialLabel}
                  onClick={() => setFeatureOpen(true)}
                  mediaAspectClass="aspect-[2/3]"
                />
              </div>
            ) : null}
            {Array.from({ length: storyAddPads }, (_, index) => (
              <div
                key={`add-special-${index}`}
                className="hidden min-w-0 sm:block sm:w-auto sm:min-w-0 sm:shrink"
              >
                <EventCardPlaceholder
                  title={dict.events.yourEventHereTitle}
                  label={dict.events.yourEventHereGeneric}
                  onClick={onAddEvent}
                  mediaAspectClass="aspect-[2/3]"
                />
              </div>
            ))}
          </div>
          <div className={desktopScrollRail ? undefined : "sm:hidden"}>
            <HorizontalRailScrollCue
              canScrollRight={canScrollRight}
              nextLabel={dict.events.scrollRailNext}
              onNext={() =>
                scrollToIndex(Math.min(activeIndex + 1, railItemCount - 1))
              }
            />
          </div>
        </div>
      )}

      <FeatureSpecialModal
        open={featureOpen}
        onClose={() => setFeatureOpen(false)}
        dict={dict}
      />

      <HomeAlerts
        open={alertsOpen}
        onClose={() => setAlertsOpen(false)}
        alerts={alerts}
        dict={dict}
        locale={locale}
        returnTo={returnTo}
      />
    </section>
  );
};

export const TodayHighlights = memo(TodayHighlightsComponent);
