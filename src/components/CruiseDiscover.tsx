"use client";

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ChevronRight, Clock } from "lucide-react";
import { EventCard } from "@/components/EventCard";
import { EventImage } from "@/components/EventImage";
import { IntentLink } from "@/components/IntentLink";
import { TodayHighlights } from "@/components/TodayHighlights";
import { VenueAudienceCards } from "@/components/VenueAudienceCards";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import type { HomeAlert } from "@/lib/alerts";
import {
  ALL_ABOARD_PRESETS,
  CRUISE_PORTS,
  CRUISE_PORT_SLUGS,
  cruisePortsWithShipsToday,
  type CruiseItinerary,
  type CruiseItineraryFit,
  type CruiseItineraryId,
  type CruisePortSlug,
  type CruiseRankedEvent,
  atLocalHour,
  cruiseDayPhase,
  cruiseLoopPath,
  cruiseVenueAllowlist,
  formatAllAboardParam,
  formatClockMinutes,
  formatRemainingDuration,
  itinerariesForPort,
  itineraryTimeFit,
  leaveByMinutes,
  localMinutesOfDay,
  minutesUntil,
  rankCruiseEvents,
  resolveItineraryStops,
  typicalCruiseCallsForPort,
  viableItinerariesForPort,
  visibleCruiseEvents,
} from "@/lib/cruise";
import { cruiseCallImageUrl } from "@/lib/cruise-call-events";
import { CARD_GRID_CLASS, SECTION_TITLE_CLASS } from "@/lib/page-shell";
import { fillTemplate } from "@/lib/seo";
import type { Event, Venue } from "@/lib/types";

const CRUISE_HIGHLIGHT_LIMIT = 6;
const PORT_EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

/** Same warm wash as the weekend newsletter card. */
const CRUISE_PANEL_CLASS =
  "relative overflow-hidden rounded-3xl border border-orange-300/70 bg-gradient-to-br from-orange-50 via-[#fff7f0] to-rose-50/80 shadow-[0_16px_40px_-20px_rgba(244,63,94,0.28)] ring-1 ring-orange-200/40 dark:border-orange-500/35 dark:from-orange-950/45 dark:via-[#1c1410] dark:to-rose-950/30 dark:shadow-[0_20px_48px_-22px_rgba(0,0,0,0.75)] dark:ring-orange-400/15";

const CRUISE_PANEL_PAD_CLASS = "px-4 py-4 sm:px-5";
const CRUISE_GLOW_BLOB_CLASS =
  "pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full bg-gradient-to-br from-orange-400/40 via-rose-300/25 to-transparent blur-3xl dark:from-orange-400/30 dark:via-rose-400/15";
const CRUISE_CLOCK_CHIP_CLASS =
  "mt-4 inline-flex max-w-full items-start gap-2.5 rounded-2xl bg-gradient-to-r from-amber-50 via-orange-50 to-rose-50/80 px-4 py-3 text-base font-bold leading-snug text-orange-950 ring-1 ring-orange-200/60 dark:from-amber-400/18 dark:via-orange-400/14 dark:to-rose-400/10 dark:text-orange-50 dark:ring-orange-300/20";
const CRUISE_PRIMARY_BTN_CLASS =
  "inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-orange-500 via-rose-500 to-fuchsia-500 px-4 py-3 text-base font-bold text-white shadow-sm shadow-rose-500/30 transition-[transform,filter] active:scale-[0.98]";
const CRUISE_FIELD_LABEL_CLASS =
  "text-sm font-bold uppercase tracking-wide text-neutral-600 dark:text-neutral-300";
const CRUISE_SHIP_TILE_BASE =
  "flex min-w-[8.5rem] flex-1 flex-col overflow-hidden rounded-2xl text-left touch-manipulation transition-[box-shadow,ring-color,transform] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500";
const CRUISE_SHIP_TILE_SELECTED = `${CRUISE_SHIP_TILE_BASE} bg-white/90 ring-2 ring-orange-500 shadow-sm shadow-rose-500/20 dark:bg-white/[0.08] dark:ring-orange-400`;
const CRUISE_SHIP_TILE_IDLE = `${CRUISE_SHIP_TILE_BASE} bg-white/90 ring-1 ring-orange-200/55 hover:ring-orange-300/80 dark:bg-white/[0.06] dark:ring-white/10 dark:hover:ring-orange-400/40`;

interface CruiseDiscoverProps {
  locale: Locale;
  dict: Dictionary;
  port: CruisePortSlug;
  allAboardMinutes: number;
  events: Event[];
  venues: Venue[];
  alerts: HomeAlert[];
  returnTo: string;
  onPortChange: (port: CruisePortSlug) => void;
  onAllAboardChange: (minutes: number) => void;
  /**
   * Cruise page: caller lays out `controls` then `feed` under the port title.
   */
  children?: (parts: { controls: ReactNode; feed: ReactNode }) => ReactNode;
}

export function CruiseDiscover({
  locale,
  dict,
  port,
  allAboardMinutes,
  events,
  venues,
  alerts,
  returnTo,
  onPortChange,
  onAllAboardChange,
  children,
}: CruiseDiscoverProps) {
  const panelClass = CRUISE_PANEL_CLASS;
  const [now, setNow] = useState(() => new Date());
  const [clockReady, setClockReady] = useState(false);
  const [customTimeOpen, setCustomTimeOpen] = useState(() => {
    const calls = typicalCruiseCallsForPort(port);
    return (
      calls.length > 0 &&
      !calls.some((call) => call.allAboardMinutes === allAboardMinutes)
    );
  });
  const [portThumb, setPortThumb] = useState({ left: 0, width: 0 });
  const [portFlash, setPortFlash] = useState(0);
  const portTablistRef = useRef<HTMLDivElement>(null);
  const copy = dict.cruise;
  const portMeta = CRUISE_PORTS[port];
  const portLabel = port === "taino-bay" ? copy.tainoBay : copy.amberCove;
  const portHint = port === "taino-bay" ? copy.tainoBayHint : copy.amberCoveHint;
  const leaveBy = leaveByMinutes(portMeta, allAboardMinutes);
  const remaining = minutesUntil(leaveBy, now);
  const leaveLabel = formatClockMinutes(leaveBy, locale);
  const staticLeave = fillTemplate(copy.leaveBy, { time: leaveLabel });
  const phase = clockReady
    ? cruiseDayPhase(portMeta, allAboardMinutes, now)
    : "open";
  const sailed = phase === "sailed";
  const typicalCalls = useMemo(
    () => typicalCruiseCallsForPort(port, now),
    [port, now],
  );
  const matchingCalls = typicalCalls.filter(
    (call) => call.allAboardMinutes === allAboardMinutes,
  );
  const selectedShip = matchingCalls.length === 1 ? matchingCalls[0] : null;
  const shipTimeMatch = matchingCalls.length > 0;
  const showTimeSelect =
    typicalCalls.length === 0 || customTimeOpen || !shipTimeMatch;
  const arriveMinutes = typicalCalls
    .map((call) => call.arriveMinutes)
    .filter((minutes): minutes is number => minutes != null);
  const dockMinutes =
    selectedShip?.arriveMinutes ??
    (arriveMinutes.length > 0 ? Math.min(...arriveMinutes) : 7 * 60);
  const beforeDock = clockReady && localMinutesOfDay(now) < dockMinutes;
  const otherPortWithShips = cruisePortsWithShipsToday(now).find(
    (slug) => slug !== port,
  );
  const portQuiet = typicalCalls.length === 0 && Boolean(otherPortWithShips);
  /** Hide routes once head-back starts, or when none still fit the remaining window. */
  const loops = useMemo(() => itinerariesForPort(port), [port]);
  const viableLoops = useMemo(() => {
    if (!clockReady) return loops;
    return viableItinerariesForPort(port, remaining);
  }, [clockReady, loops, port, remaining]);
  const loopsClosed =
    clockReady && (sailed || remaining <= 15 || viableLoops.length === 0);
  const aboardLabel = formatClockMinutes(allAboardMinutes, locale);
  const clockLine = !clockReady
    ? staticLeave
    : sailed
      ? copy.shipsSailed
      : phase === "leave-now"
        ? copy.pastLeave
        : remaining <= 15
          ? copy.leaveByNow
          : staticLeave;
  const clockNote =
    !clockReady || sailed || phase !== "open" || remaining <= 15
      ? null
      : beforeDock
        ? copy.shipsDockMorning
        : fillTemplate(copy.minutesLeft, {
            duration: formatRemainingDuration(remaining, locale),
          });
  const ranked = useMemo(() => {
    const clock = !clockReady ? atLocalHour(now, 10) : now;
    return rankCruiseEvents(events, port, allAboardMinutes, clock);
  }, [events, port, allAboardMinutes, now, clockReady]);
  const visible = useMemo(() => visibleCruiseEvents(ranked), [ranked]);
  const highlightEvents = visible.slice(0, CRUISE_HIGHLIGHT_LIMIT);
  const moreFits = visible.slice(CRUISE_HIGHLIGHT_LIMIT);
  const allowSlugs = useMemo(() => cruiseVenueAllowlist(port), [port]);
  const panelEyebrow = sailed ? copy.sailedEyebrow : copy.eyebrow;
  const venuesHeading = sailed ? copy.venuesTitleSailed : copy.venuesTitle;

  useEffect(() => {
    setClockReady(true);
    const id = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    setCustomTimeOpen(typicalCalls.length > 0 && !shipTimeMatch);
  }, [port, typicalCalls.length, shipTimeMatch]);

  useLayoutEffect(() => {
    const list = portTablistRef.current;
    if (!list) return;

    function measure() {
      const tablist = portTablistRef.current;
      if (!tablist) return;
      const selected = tablist.querySelector<HTMLElement>(
        '[role="tab"][aria-selected="true"]',
      );
      if (!selected) return;
      setPortThumb({
        left: selected.offsetLeft,
        width: selected.offsetWidth,
      });
    }

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, [port]);

  function selectPort(slug: CruisePortSlug) {
    if (slug === port) return;
    setPortFlash((n) => n + 1);
    onPortChange(slug);
  }

  const controls = (
      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[minmax(18rem,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-8">
        <section className="min-w-0">
          <h2 className={`mb-3 ${SECTION_TITLE_CLASS}`}>{panelEyebrow}</h2>
          <div
            className={`${panelClass} ${CRUISE_PANEL_PAD_CLASS} relative overflow-hidden lg:px-5 lg:py-5`}
          >
          <div aria-hidden className={CRUISE_GLOW_BLOB_CLASS} />

          <div
            ref={portTablistRef}
            className="relative flex rounded-2xl bg-orange-50/90 p-1 ring-1 ring-orange-200/60 dark:bg-white/[0.06] dark:ring-white/12"
            role="tablist"
            aria-label={copy.portLabel}
          >
            <span
              key={portFlash}
              aria-hidden
              className={`pointer-events-none absolute top-1 bottom-1 rounded-xl bg-white shadow-[0_1px_3px_rgba(0,0,0,0.12),0_0_0_1px_rgba(249,115,22,0.28)] dark:bg-gradient-to-r dark:from-orange-500 dark:via-rose-500 dark:to-fuchsia-500 dark:shadow-[0_6px_18px_-6px_rgba(244,63,94,0.6)] ${
                portThumb.width > 0 ? "cruise-port-thumb opacity-100" : "opacity-0"
              }`}
              style={{
                left: portThumb.left,
                width: portThumb.width,
                transition: `left 280ms ${PORT_EASE}, width 280ms ${PORT_EASE}, opacity 120ms ease-out`,
              }}
            />
            {CRUISE_PORT_SLUGS.map((slug) => {
              const selected = slug === port;
              const label = slug === "taino-bay" ? copy.tainoBay : copy.amberCove;
              return (
                <button
                  key={slug}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => selectPort(slug)}
                  className={`relative z-10 flex-1 rounded-xl px-3 py-3 text-base font-bold touch-manipulation transition-[color,transform] duration-200 ease-out active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${
                    selected
                      ? "text-neutral-950 dark:text-white"
                      : "text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <p
            key={`hint-${port}`}
            className="cruise-port-swap relative mt-3 text-base font-semibold leading-snug text-orange-700 dark:text-orange-300"
            aria-live="polite"
          >
            {portLabel}
            <span
              className="font-medium text-neutral-500 dark:text-neutral-400"
            >
              {" · "}
              {portHint}
            </span>
          </p>

          <div key={`form-${port}`} className="cruise-port-swap relative">
            {portQuiet && otherPortWithShips ? (
              <div className="mt-4">
                <p className="text-base font-bold text-neutral-900 dark:text-neutral-50">
                  {fillTemplate(copy.noShipsAtPort, { port: portLabel })}
                </p>
                <p className="mt-1 text-sm font-medium text-neutral-600 dark:text-neutral-300">
                  {fillTemplate(copy.shipsAtOtherPort, {
                    port:
                      otherPortWithShips === "taino-bay"
                        ? copy.tainoBay
                        : copy.amberCove,
                  })}
                </p>
                <button
                  type="button"
                  onClick={() => onPortChange(otherPortWithShips)}
                  className={`mt-3 w-full ${CRUISE_PRIMARY_BTN_CLASS}`}
                >
                  {fillTemplate(copy.switchToPort, {
                    port:
                      otherPortWithShips === "taino-bay"
                        ? copy.tainoBay
                        : copy.amberCove,
                  })}
                </button>
              </div>
            ) : !sailed ? (
              <div className="mt-4">
                {typicalCalls.length > 0 ? (
                  <div>
                    <span className={CRUISE_FIELD_LABEL_CLASS}>
                      {copy.allAboardTypical}
                    </span>
                    <div
                      className="mt-2 flex flex-wrap gap-2"
                      role="group"
                      aria-label={copy.allAboardTypical}
                    >
                      {typicalCalls.map((call) => {
                        const selected =
                          call.allAboardMinutes === allAboardMinutes;
                        const backBy = fillTemplate(copy.backBy, {
                          time: formatClockMinutes(call.allAboardMinutes, locale),
                        });
                        return (
                          <button
                            key={call.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => {
                              setCustomTimeOpen(false);
                              onAllAboardChange(call.allAboardMinutes);
                            }}
                            className={
                              selected
                                ? CRUISE_SHIP_TILE_SELECTED
                                : CRUISE_SHIP_TILE_IDLE
                            }
                          >
                            <span className="relative block h-[4.5rem] w-full overflow-hidden bg-neutral-200 dark:bg-neutral-800">
                              <EventImage
                                src={cruiseCallImageUrl(call.ship)}
                                alt=""
                                sizes="160px"
                                variant="thumb"
                                className="object-cover"
                              />
                            </span>
                            <span className="block px-2.5 py-2">
                              <span className="block text-sm font-bold leading-snug text-neutral-900 dark:text-neutral-50">
                                {call.ship}
                              </span>
                              <span className="mt-0.5 block text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                                {backBy}
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <p className="text-sm font-medium leading-snug text-neutral-600 dark:text-neutral-300">
                    {copy.allAboardHint}
                  </p>
                )}
                {typicalCalls.length > 0 && !showTimeSelect ? (
                  <button
                    type="button"
                    className="mt-3 text-sm font-bold text-orange-700 underline decoration-orange-300 underline-offset-[3px] touch-manipulation dark:text-orange-300"
                    onClick={() => setCustomTimeOpen(true)}
                  >
                    {copy.cardTimeDifferent}
                  </button>
                ) : null}
                {showTimeSelect ? (
                  <label className="mt-3 block">
                    <span className={CRUISE_FIELD_LABEL_CLASS}>
                      {typicalCalls.length > 0 ? copy.otherAboard : copy.allAboard}
                    </span>
                    <select
                      className="mt-2 w-full rounded-2xl border-0 bg-white/95 px-4 py-3.5 text-lg font-bold text-neutral-950 outline-none ring-1 ring-orange-200/60 focus:ring-2 focus:ring-orange-400 dark:bg-white/[0.08] dark:text-white dark:ring-white/12 dark:focus:ring-orange-400/70"
                      aria-label={copy.allAboardHelp}
                      value={formatAllAboardParam(allAboardMinutes)}
                      onChange={(event) => {
                        const next = ALL_ABOARD_PRESETS.find(
                          (preset) =>
                            formatAllAboardParam(preset) === event.target.value,
                        );
                        if (next != null) onAllAboardChange(next);
                      }}
                    >
                      {ALL_ABOARD_PRESETS.map((preset) => (
                        <option
                          key={preset}
                          value={formatAllAboardParam(preset)}
                          className="bg-white text-neutral-950 dark:bg-neutral-900 dark:text-white"
                        >
                          {formatClockMinutes(preset, locale)}
                        </option>
                      ))}
                    </select>
                  </label>
                ) : null}
              </div>
            ) : null}

            {portQuiet ? null : (
              <div className="mt-4">
                {!sailed ? (
                  <div>
                    {selectedShip ? (
                      <p className="text-lg font-extrabold leading-snug text-neutral-950 dark:text-neutral-50">
                        {selectedShip.ship}
                      </p>
                    ) : null}
                    <p className="mt-0.5 text-base font-semibold text-neutral-700 dark:text-neutral-200">
                      {fillTemplate(copy.returnBy, { time: aboardLabel })}
                    </p>
                  </div>
                ) : null}
                <p
                  className={`${CRUISE_CLOCK_CHIP_CLASS} ${sailed ? "" : "!mt-3"}`}
                >
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-orange-500 dark:text-orange-300"
                    aria-hidden
                  />
                  <span>{clockLine}</span>
                </p>
                {clockNote ? (
                  <p className="mt-2 text-sm font-semibold text-neutral-600 dark:text-neutral-300">
                    {clockNote}
                  </p>
                ) : null}
              </div>
            )}
            {sailed ? (
              <a
                href={`/${locale}?city=puerto-plata`}
                className={`mt-4 w-full ${CRUISE_PRIMARY_BTN_CLASS}`}
              >
                {copy.exit}
              </a>
            ) : null}
          </div>
          </div>
        </section>

        {portQuiet ? null : loopsClosed ? (
          <section
            key={`loops-closed-${port}-${sailed ? "sailed" : "leave"}`}
            className="cruise-port-swap min-w-0"
          >
            <h2 className={`mb-3 ${SECTION_TITLE_CLASS}`}>
              {sailed ? copy.sailedLoopsTitle : copy.leaveNowLoopsTitle}
            </h2>
            <div
              className={`${panelClass} ${CRUISE_PANEL_PAD_CLASS} relative flex h-full flex-col justify-center overflow-hidden py-5`}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -left-8 -top-10 h-36 w-36 rounded-full bg-gradient-to-br from-rose-300/25 via-orange-300/20 to-transparent blur-3xl dark:from-rose-400/22 dark:via-orange-400/18"
              />
              <div className="relative mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400/20 via-rose-400/15 to-fuchsia-400/10 ring-1 ring-orange-300/30 dark:from-orange-400/25 dark:via-rose-400/20 dark:to-fuchsia-400/15 dark:ring-orange-300/25">
                <Clock
                  className="h-5 w-5 text-orange-600 dark:text-orange-300"
                  aria-hidden
                />
              </div>
              <p className="relative mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                {sailed ? copy.sailedLoopsBody : copy.leaveNowLoopsBody}
              </p>
              {sailed ? (
                <a
                  href={`/${locale}?city=puerto-plata`}
                  className={`relative mt-4 w-full sm:w-auto ${CRUISE_PRIMARY_BTN_CLASS}`}
                >
                  {copy.exit}
                </a>
              ) : null}
            </div>
          </section>
        ) : viableLoops.length > 0 ? (
          <section key={`loops-${port}`} className="cruise-port-swap min-w-0">
            <h2 className={`mb-3 ${SECTION_TITLE_CLASS}`}>
              {copy.itinerariesTitle}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {viableLoops.map((loop) => (
                <ItineraryCard
                  key={loop.id}
                  itinerary={loop}
                  locale={locale}
                  dict={dict}
                  events={events}
                  venues={venues}
                  allAboardMinutes={allAboardMinutes}
                  timeFit={
                    clockReady ? itineraryTimeFit(loop, remaining) : "fits"
                  }
                  returnTo={returnTo}
                  returnTitle={panelEyebrow}
                />
              ))}
            </div>
          </section>
        ) : null}
      </div>
  );

  const feed = (
    <div className="flex flex-col gap-6">
      <div key={`feed-${port}`} className="cruise-port-swap flex flex-col gap-6">
        {portQuiet ? null : !sailed && highlightEvents.length > 0 ? (
          <TodayHighlights
            events={highlightEvents.map((item) => item.event)}
            locale={locale}
            dict={dict}
            prefiltered
            title={copy.fitsTitle}
            hideSeeAll
            returnTo={returnTo}
            returnTitle={panelEyebrow}
            alerts={alerts}
            notes={Object.fromEntries(
              highlightEvents.map((item) => [
                item.event.id,
                cruiseNote(item, dict),
              ]),
            )}
          />
        ) : null}

        {!portQuiet && !sailed && moreFits.length > 0 ? (
          <section>
            <h2 className={`mb-3 ${SECTION_TITLE_CLASS}`}>
              {copy.moreFits}
            </h2>
            <div className={CARD_GRID_CLASS}>
              {moreFits.map((item) => (
                <EventCard
                  key={item.event.id}
                  event={item.event}
                  dict={dict}
                  locale={locale}
                  returnTo={returnTo}
                  returnTitle={panelEyebrow}
                  view="cards"
                  note={cruiseNote(item, dict)}
                />
              ))}
            </div>
          </section>
        ) : null}

        {portQuiet ? null : (
        <VenueAudienceCards
          locale={locale}
          dict={dict}
          initialVenues={venues}
          citySlug="puerto-plata"
          audiences={["visitor"]}
          allowedSlugs={allowSlugs}
          visitorTitle={venuesHeading}
          returnTo={returnTo}
          returnTitle={panelEyebrow}
        />
        )}

        {phase === "open" && !loopsClosed && !portQuiet ? (
          <aside className="rounded-2xl border border-amber-200/80 bg-amber-50 px-4 py-4 dark:border-amber-500/30 dark:bg-amber-950/30">
            <h2 className="text-sm font-extrabold text-amber-950 dark:text-amber-100">
              {copy.skipTitle}
            </h2>
            <p className="mt-1 text-sm leading-snug text-amber-950/80 dark:text-amber-100/80">
              {port === "taino-bay" ? copy.skipTaino : copy.skipAmber}
            </p>
          </aside>
        ) : null}
      </div>

      <a
        href={`/${locale}?city=puerto-plata`}
        className="mb-2 inline-flex items-center justify-center rounded-full bg-neutral-900 px-4 py-2.5 text-sm font-bold text-white dark:bg-neutral-100 dark:text-neutral-900"
      >
        {copy.exit}
      </a>
    </div>
  );

  if (children) return children({ controls, feed });

  return (
    <div className="flex flex-col gap-6">
      {controls}
      {feed}
    </div>
  );
}

function ItineraryCard({
  itinerary,
  locale,
  dict,
  events,
  venues,
  allAboardMinutes,
  timeFit,
  returnTo,
  returnTitle,
}: {
  itinerary: CruiseItinerary;
  locale: Locale;
  dict: Dictionary;
  events: Event[];
  venues: Venue[];
  allAboardMinutes: number;
  timeFit: CruiseItineraryFit;
  returnTo: string;
  returnTitle: string;
}) {
  const copy = dict.cruise.loops[itinerary.id as CruiseItineraryId];
  const stops = resolveItineraryStops(itinerary, locale, events, venues);
  const minutes = itinerary.typicalMinutes + itinerary.taxiMinutes;
  const loopHref = cruiseLoopPath(
    locale,
    itinerary.port,
    itinerary.id,
    allAboardMinutes,
  );
  const fitLabel =
    timeFit === "too-late"
      ? dict.cruise.loopTooLate
      : timeFit === "tight"
        ? dict.cruise.tight
        : null;

  return (
    <article
      className={`${CRUISE_PANEL_CLASS} p-4 transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-18px_rgba(244,63,94,0.28)] dark:hover:shadow-[0_20px_44px_-20px_rgba(244,63,94,0.35)]`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-8 top-0 h-24 w-24 rounded-full bg-gradient-to-br from-orange-400/20 via-rose-400/10 to-transparent blur-2xl dark:from-orange-400/25 dark:via-rose-500/15"
      />
      <div className="relative flex items-start justify-between gap-2">
        <h3 className="font-sans text-lg font-extrabold tracking-tight text-neutral-950 dark:text-neutral-50">
          <IntentLink
            href={loopHref}
            className="underline decoration-orange-300 underline-offset-[3px] touch-manipulation"
          >
            {copy.title}
          </IntentLink>
        </h3>
        <span
          className="shrink-0 rounded-full bg-gradient-to-r from-orange-50 to-rose-50 px-2.5 py-0.5 text-xs font-bold text-orange-700 ring-1 ring-orange-200/70 dark:from-orange-500/20 dark:to-rose-500/15 dark:text-orange-200 dark:ring-orange-400/25"
        >
          {fillTemplate(dict.cruise.itineraryMinutes, { minutes: String(minutes) })}
        </span>
      </div>
      <p className="relative mt-1 text-sm leading-snug text-neutral-600 dark:text-neutral-300">
        {copy.body}
      </p>
      {fitLabel ? (
        <p className="relative mt-2 text-xs font-bold text-amber-800 dark:text-amber-200">
          {fitLabel}
        </p>
      ) : null}
      <ol className="relative mt-3 space-y-0.5">
        {stops.map((stop, index) => (
          <li key={stop.slug}>
            <IntentLink
              href={stop.href}
              returnTo={returnTo}
              returnTitle={returnTitle}
              className="flex min-h-11 items-center gap-2 rounded-lg px-1 py-1.5 text-sm font-semibold text-orange-700 touch-manipulation active:bg-orange-50 dark:text-orange-300 dark:active:bg-orange-950/40"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-100 to-rose-100 text-[11px] font-bold text-orange-700 dark:from-orange-500/25 dark:to-rose-500/20 dark:text-orange-200">
                {index + 1}
              </span>
              <span className="min-w-0 flex-1 truncate underline decoration-orange-300 underline-offset-[3px] dark:decoration-orange-700">
                {stop.name}
              </span>
              <ChevronRight
                className="h-4 w-4 shrink-0 text-orange-500 dark:text-orange-400"
                aria-hidden
              />
            </IntentLink>
          </li>
        ))}
      </ol>
      <IntentLink
        href={loopHref}
        pendingFeedback
        className="relative mt-3 flex min-h-11 items-center justify-center gap-1 rounded-2xl bg-gradient-to-r from-orange-50 via-rose-50 to-orange-50 px-3 text-sm font-bold text-orange-800 ring-1 ring-orange-200/60 touch-manipulation transition-[filter,transform,box-shadow] active:bg-orange-100 dark:from-orange-500/22 dark:via-rose-500/16 dark:to-fuchsia-500/12 dark:text-orange-50 dark:ring-orange-300/25 dark:active:brightness-110"
      >
        {dict.cruise.viewRoute}
        <ChevronRight className="h-4 w-4" aria-hidden />
      </IntentLink>
    </article>
  );
}

export function cruiseNote(item: CruiseRankedEvent, dict: Dictionary): string {
  const parts: string[] = [];
  if (item.travel?.kind === "walk") {
    parts.push(
      fillTemplate(dict.cruise.walk, { minutes: String(item.travel.walkMinutes) }),
    );
  } else if (item.travel) {
    parts.push(
      fillTemplate(dict.cruise.taxi, { minutes: String(item.travel.driveMinutes) }),
    );
  }
  parts.push(
    fillTemplate(dict.cruise.visit, { minutes: String(item.visitMinutes) }),
  );
  if (item.fit === "tight") parts.push(dict.cruise.tight);
  return parts.join(" · ");
}
