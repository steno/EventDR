"use client";

import {
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
  type Ref,
} from "react";
import { ChevronRight } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import type { FilterTimeRange } from "@/lib/filters";
import type { AllBrowseDayGroup } from "@/lib/list-day-groups";
import {
  chunkBrowseDayEvents,
  BROWSE_DAY_PAGE_SIZE,
} from "@/lib/list-day-groups";
import {
  CARD_GRID_CLASS,
  DAY_GROUP_TITLE_CLASS,
} from "@/lib/page-shell";
import { BrowseDayTitleBar } from "@/components/BrowseDayTitleBar";
import { EventCard } from "@/components/EventCard";
import type { EventWithVenueSiblings } from "@/lib/venue-recurring-siblings";

/**
 * Desktop All-tab dated strip — wrap instead of a horizontal scroller.
 * ~220px tiles; wider column gap than the inner fold so days read as clusters.
 */
const BROWSE_DAY_GRID_CLASS =
  "grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] items-start gap-x-7 gap-y-6";

/** Fixed fold viewport — same 2:3 poster ratio as a single EventCard. */
const BROWSE_DAY_FOLD_FRAME_CLASS =
  "relative isolate aspect-[2/3] w-full overflow-hidden rounded-xl";

/** Tight gutters inside a day so space can go between day columns instead. */
const BROWSE_DAY_FOLD_GAP_CLASS = "gap-1";

/** Muted day tray — warm cream on light (matches page `#f6f3ee`), not cool grey. */
const BROWSE_DAY_TRAY_CLASS =
  "flex min-w-0 flex-col rounded-2xl bg-[#ebe6dc]/90 p-2 ring-1 ring-stone-400/25 dark:bg-neutral-800/70 dark:ring-white/12";

const BROWSE_DAY_MORE_CLASS =
  "inline-flex h-9 shrink-0 items-center gap-0.5 rounded-lg bg-orange-50 px-2 text-xs font-bold text-orange-600 transition-colors touch-manipulation hover:bg-orange-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 dark:bg-orange-950/50 dark:text-orange-300 dark:hover:bg-orange-950/70";

const SWIPE_THRESHOLD_PX = 40;

type BrowseEvent = EventWithVenueSiblings;

interface AllBrowseCalendarProps {
  days: AllBrowseDayGroup<BrowseEvent>[];
  recurring: BrowseEvent[];
  dict: Dictionary;
  locale: Locale;
  returnTo?: string;
  returnTitle?: string | null;
  listTimeRange: FilterTimeRange;
  pendingId: string | null;
  onNavigate: (id: string) => void;
  showEnlarge: boolean;
  weeklyHeading: string;
  /** Trailing tiles under Weekly & daily (More, pads, end teaser). */
  weeklyTrailing?: ReactNode;
  /** Measures CARD_GRID_CLASS tracks so Weekly & daily can fill leftover columns. */
  weeklyGridRef?: Ref<HTMLDivElement>;
}

interface BrowseDayColumnProps {
  day: AllBrowseDayGroup<BrowseEvent>;
  dict: Dictionary;
  locale: Locale;
  returnTo?: string;
  returnTitle?: string | null;
  listTimeRange: FilterTimeRange;
  pendingId: string | null;
  onNavigate: (id: string) => void;
  showEnlarge: boolean;
}

function foldGridClass(visibleCount: number): string {
  if (visibleCount <= 1) return "h-full min-h-0";
  if (visibleCount === 2)
    return `grid h-full min-h-0 grid-cols-2 grid-rows-1 ${BROWSE_DAY_FOLD_GAP_CLASS}`;
  return `grid h-full min-h-0 grid-cols-2 grid-rows-2 ${BROWSE_DAY_FOLD_GAP_CLASS}`;
}

function BrowseDayEventGrid({
  events,
  dict,
  locale,
  returnTo,
  returnTitle,
  listTimeRange,
  pendingId,
  onNavigate,
  showEnlarge,
}: {
  events: BrowseEvent[];
  dict: Dictionary;
  locale: Locale;
  returnTo?: string;
  returnTitle?: string | null;
  listTimeRange: FilterTimeRange;
  pendingId: string | null;
  onNavigate: (id: string) => void;
  showEnlarge: boolean;
}) {
  return (
    <div className={foldGridClass(events.length)}>
      {events.map((event) => (
        <div key={event.id} className="min-h-0 min-w-0">
          <EventCard
            event={event}
            dict={dict}
            locale={locale}
            returnTo={returnTo}
            returnTitle={returnTitle}
            listTimeRange={listTimeRange}
            omitRelativeDayLabels
            view="cards"
            pending={pendingId === event.id}
            dimmed={pendingId != null && pendingId !== event.id}
            onNavigate={() => onNavigate(event.id)}
            showEnlarge={showEnlarge}
          />
        </div>
      ))}
    </div>
  );
}

/**
 * One date cell — fixed poster footprint. Busy days keep that size; More
 * slides the next page of posters inside the card.
 */
function BrowseDayColumn({
  day,
  dict,
  locale,
  returnTo,
  returnTitle,
  listTimeRange,
  pendingId,
  onNavigate,
  showEnlarge,
}: BrowseDayColumnProps) {
  const pages = chunkBrowseDayEvents(day.events, BROWSE_DAY_PAGE_SIZE);
  const pageCount = pages.length;
  const [page, setPage] = useState(0);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const activePage = pageCount === 0 ? 0 : Math.min(page, pageCount - 1);
  const canSlide = pageCount > 1;

  if (pageCount === 0) return null;

  function goTo(next: number) {
    if (pageCount <= 1) return;
    setPage(((next % pageCount) + pageCount) % pageCount);
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!canSlide) return;
    pointerStart.current = { x: event.clientX, y: event.clientY };
    swiped.current = false;
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start || !canSlide) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < SWIPE_THRESHOLD_PX || Math.abs(dx) < Math.abs(dy)) return;
    swiped.current = true;
    goTo(activePage + (dx < 0 ? 1 : -1));
  }

  const moreButton = canSlide ? (
    <button
      type="button"
      onClick={() => goTo(activePage + 1)}
      className={BROWSE_DAY_MORE_CLASS}
      aria-label={dict.events.moreThatDayAria}
    >
      {dict.events.moreThatDay}
      <ChevronRight className="h-3.5 w-3.5" aria-hidden />
    </button>
  ) : null;

  return (
    <section role="listitem" className={BROWSE_DAY_TRAY_CLASS}>
      <BrowseDayTitleBar
        date={day.date}
        locale={locale}
        variant="tray"
        trailing={moreButton}
      />
      <div
        className={BROWSE_DAY_FOLD_FRAME_CLASS}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          pointerStart.current = null;
        }}
        onClickCapture={(event) => {
          if (!swiped.current) return;
          event.preventDefault();
          event.stopPropagation();
          swiped.current = false;
        }}
      >
        {canSlide ? (
          <div
            className="flex h-full transition-transform duration-300 ease-out motion-reduce:transition-none"
            style={{
              width: `${pageCount * 100}%`,
              transform: `translateX(-${(activePage * 100) / pageCount}%)`,
            }}
          >
            {pages.map((pageEvents, pageIndex) => (
              <div
                key={pageEvents.map((event) => event.id).join(":")}
                className="h-full shrink-0"
                style={{ width: `${100 / pageCount}%` }}
                inert={pageIndex !== activePage ? true : undefined}
                aria-hidden={pageIndex !== activePage}
              >
                <BrowseDayEventGrid
                  events={pageEvents}
                  dict={dict}
                  locale={locale}
                  returnTo={returnTo}
                  returnTitle={returnTitle}
                  listTimeRange={listTimeRange}
                  pendingId={pendingId}
                  onNavigate={onNavigate}
                  showEnlarge={showEnlarge}
                />
              </div>
            ))}
          </div>
        ) : (
          <BrowseDayEventGrid
            events={pages[0] ?? []}
            dict={dict}
            locale={locale}
            returnTo={returnTo}
            returnTitle={returnTitle}
            listTimeRange={listTimeRange}
            pendingId={pendingId}
            onNavigate={onNavigate}
            showEnlarge={showEnlarge}
          />
        )}
      </div>
    </section>
  );
}

/**
 * Desktop All-tab calendar: one fixed fold-cell per dated day (wraps), then
 * Weekly & daily. Parent mounts this only at `xl+` — mobile keeps stacked days.
 */
export function AllBrowseCalendar({
  days,
  recurring,
  dict,
  locale,
  returnTo,
  returnTitle,
  listTimeRange,
  pendingId,
  onNavigate,
  showEnlarge,
  weeklyHeading,
  weeklyTrailing,
  weeklyGridRef,
}: AllBrowseCalendarProps) {
  return (
    <div className="min-w-0 max-w-full">
      {days.length > 0 ? (
        <div
          className={BROWSE_DAY_GRID_CLASS}
          role="list"
          aria-label={dict.time.all}
        >
          {days.map((day) => (
            <BrowseDayColumn
              key={day.date}
              day={day}
              dict={dict}
              locale={locale}
              returnTo={returnTo}
              returnTitle={returnTitle}
              listTimeRange={listTimeRange}
              pendingId={pendingId}
              onNavigate={onNavigate}
              showEnlarge={showEnlarge}
            />
          ))}
        </div>
      ) : null}

      {recurring.length > 0 || weeklyTrailing ? (
        <div className={days.length > 0 ? "mt-3" : undefined}>
          {recurring.length > 0 ? (
            <h2 className="pt-2">
              <span
                className={`inline-block font-sans ${DAY_GROUP_TITLE_CLASS}`}
              >
                {weeklyHeading}
              </span>
            </h2>
          ) : null}
          <div ref={weeklyGridRef} className={`mt-2 ${CARD_GRID_CLASS}`}>
            {recurring.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                dict={dict}
                locale={locale}
                returnTo={returnTo}
                returnTitle={returnTitle}
                listTimeRange={listTimeRange}
                view="cards"
                pending={pendingId === event.id}
                dimmed={pendingId != null && pendingId !== event.id}
                onNavigate={() => onNavigate(event.id)}
                showEnlarge={showEnlarge}
              />
            ))}
            {weeklyTrailing}
          </div>
        </div>
      ) : null}
    </div>
  );
}
