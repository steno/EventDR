"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { ChevronLeft, ChevronRight, House, MapPin, X } from "lucide-react";
import { CityFilterPills } from "@/components/CityFilterPills";
import { EventCard } from "@/components/EventCard";
import { IntentLink } from "@/components/IntentLink";
import { CruiseShipEntry } from "@/components/CruiseShipEntry";
import { MapPinSheetDetails } from "@/components/MapPinSheetDetails";
import { MapWhenFilter } from "@/components/MapWhenFilter";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import {
  buildCruiseCallMapPins,
  buildCruiseLoopMapPins,
  buildMapPins,
  adjacentMapPin,
  filterMapEvents,
  mapWhenForVenueDeepLink,
  withVenueDeepLinkPin,
  withVisualPinStacks,
  type MapTimeFilter,
} from "@/lib/map-events";
import { getVenueStreetAddress } from "@/lib/venue-street-address";
import {
  MAP_AREAS,
  resolveDefaultMapZoom,
  takeMapVenueFocus,
  type MapAreaId,
  type MapCameraTarget,
} from "@/lib/map-style";
import {
  CITIES,
  getCityName,
  readHomeArea,
  writeHomeArea,
  type CitySlug,
} from "@/lib/cities";
import {
  hasSeenOnboarding,
  markOnboardingSeen,
} from "@/lib/onboarding";

/** Home session area → map camera region. `null` when home has no choice yet. */
function mapAreaFromHomeStorage(): MapAreaId | null {
  const { city, areaChosen } = readHomeArea();
  if (!areaChosen) return null;
  return city ?? "north-coast";
}
import { hasCruiseShipsToday } from "@/lib/cruise";
import {
  cruiseCallAshoreHref,
  cruiseCallPlanHref,
} from "@/lib/cruise-call-events";
import { venueDetailPath } from "@/lib/event-navigation";
import { getSeedVenue } from "@/lib/venues-seed";
import { getVenueImageUrl } from "@/lib/venue-images";
import { localizeVenue } from "@/lib/venues-i18n";
import { fillTemplate } from "@/lib/seo";
import type { Event } from "@/lib/types";
import { PAGE_GUTTER_CLASS, PAGE_WIDTH_CLASS } from "@/lib/page-shell";
import { EventImage } from "@/components/EventImage";

const PIN_NAV_BUTTON_CLASS =
  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-800 ring-1 ring-neutral-200/90 transition-colors hover:bg-neutral-200 active:scale-95 dark:bg-neutral-800 dark:text-neutral-100 dark:ring-white/12 dark:hover:bg-neutral-700 sm:h-9 sm:w-9";

function PinSheetNav({
  prevLabel,
  nextLabel,
  onPrev,
  onNext,
  className = "",
}: {
  prevLabel: string;
  nextLabel: string;
  onPrev: () => void;
  onNext: () => void;
  className?: string;
}) {
  return (
    <div className={`flex shrink-0 items-center gap-1 ${className}`.trim()}>
      <button
        type="button"
        data-sheet-swipe-ignore
        aria-label={prevLabel}
        onClick={onPrev}
        className={PIN_NAV_BUTTON_CLASS}
      >
        <ChevronLeft className="h-4 w-4" aria-hidden />
      </button>
      <button
        type="button"
        data-sheet-swipe-ignore
        aria-label={nextLabel}
        onClick={onNext}
        className={PIN_NAV_BUTTON_CLASS}
      >
        <ChevronRight className="h-4 w-4" aria-hidden />
      </button>
    </div>
  );
}

function PinBrowseRow({
  prevLabel,
  nextLabel,
  onPrev,
  onNext,
  className = "mt-2",
}: {
  prevLabel: string;
  nextLabel: string;
  onPrev: () => void;
  onNext: () => void;
  className?: string;
}) {
  return (
    <div className={`grid grid-cols-2 gap-2 ${className}`.trim()}>
      <button
        type="button"
        data-sheet-swipe-ignore
        onClick={onPrev}
        className="flex min-h-10 items-center justify-center gap-1.5 rounded-2xl bg-neutral-100 px-3 text-sm font-bold text-neutral-800 ring-1 ring-neutral-200/90 transition-colors hover:bg-neutral-200 active:scale-[0.99] touch-manipulation dark:bg-neutral-800 dark:text-neutral-100 dark:ring-white/12 dark:hover:bg-neutral-700"
      >
        <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden />
        {prevLabel}
      </button>
      <button
        type="button"
        data-sheet-swipe-ignore
        onClick={onNext}
        className="flex min-h-10 items-center justify-center gap-1.5 rounded-2xl bg-neutral-100 px-3 text-sm font-bold text-neutral-800 ring-1 ring-neutral-200/90 transition-colors hover:bg-neutral-200 active:scale-[0.99] touch-manipulation dark:bg-neutral-800 dark:text-neutral-100 dark:ring-white/12 dark:hover:bg-neutral-700"
      >
        {nextLabel}
        <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
      </button>
    </div>
  );
}

/**
 * Mobile: edge-to-edge bottom sheet over the map.
 * Desktop (`sm+`): full-height right-hand column with scrollable body and
 * fixed Previous/Next footer.
 */
const MAP_PIN_SHEET_CLASS =
  "animate-slide-up absolute inset-x-0 bottom-0 z-20 max-h-[min(90dvh,44rem)] overflow-y-auto overflow-x-hidden rounded-t-3xl border border-b-0 border-neutral-200 bg-white/98 p-3 pb-[max(0.85rem,env(safe-area-inset-bottom))] shadow-[0_-12px_40px_-12px_rgba(0,0,0,0.35)] backdrop-blur-xl dark:border-neutral-800 dark:bg-neutral-950/98 sm:static sm:inset-auto sm:flex sm:h-full sm:max-h-none sm:w-[22rem] lg:w-[24rem] xl:w-[26rem] sm:shrink-0 sm:flex-col sm:overflow-hidden sm:rounded-none sm:border-0 sm:border-l sm:bg-white sm:p-0 sm:shadow-[-8px_0_24px_-12px_rgba(0,0,0,0.14)] sm:backdrop-blur-none sm:animate-none dark:sm:bg-neutral-950";

const MAP_PIN_SHEET_HEADER_CLASS =
  "mb-1 flex items-center gap-2 sm:mb-0 sm:shrink-0 sm:border-b sm:border-neutral-200/80 sm:px-4 sm:py-3 dark:sm:border-neutral-800";

const MAP_PIN_SHEET_BODY_CLASS =
  "sm:min-h-0 sm:flex-1 sm:overflow-y-auto sm:px-4 sm:py-3";

const MAP_PIN_SHEET_FOOTER_CLASS =
  "mt-2 sm:mt-0 sm:shrink-0 sm:border-t sm:border-neutral-200/80 sm:bg-white sm:px-4 sm:py-3 dark:sm:border-neutral-800 dark:sm:bg-neutral-950";

const NorthCoastMapView = dynamic(
  () =>
    import("@/components/NorthCoastMapView").then((m) => m.NorthCoastMapView),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-neutral-200 dark:bg-neutral-900">
        <MapPin className="h-8 w-8 animate-pulse text-orange-500" aria-hidden />
      </div>
    ),
  },
);

type CameraFocus = MapCameraTarget & { key: number };

interface EventsMapPageProps {
  locale: Locale;
  dict: Dictionary;
  initialEvents: Event[];
  /** Deep-link from a venue page — open/zoom that pin on load. */
  initialVenueSlug?: string | null;
}

export function EventsMapPage({
  locale,
  dict,
  initialEvents,
  initialVenueSlug = null,
}: EventsMapPageProps) {
  // Prop (legacy SSR) or sessionStorage from venue “See the area” (query stripped).
  const [venueFocusSlug] = useState<string | null>(
    () => initialVenueSlug?.trim() || takeMapVenueFocus(),
  );
  const [area, setArea] = useState<MapAreaId>("north-coast");
  const [when, setWhen] = useState<MapTimeFilter>(() =>
    venueFocusSlug
      ? mapWhenForVenueDeepLink(initialEvents, venueFocusSlug)
      : "today",
  );
  const [focusedPinId, setFocusedPinId] = useState<string | null>(null);
  const [openPinId, setOpenPinId] = useState<string | null>(null);
  const [cameraFocus, setCameraFocus] = useState<CameraFocus | null>(null);
  const homeAreaAppliedRef = useRef(false);
  const [sheetInsetPx, setSheetInsetPx] = useState(0);
  /** Index into openPin.events when a pin hosts multiple listings. */
  const [sheetEventIndex, setSheetEventIndex] = useState(0);
  /** Meta under the flyer — open by default so mobile sees details without an extra tap. */
  const [sheetExpanded, setSheetExpanded] = useState(true);
  /** One-time tip — tap a pin / photos load as you explore. */
  const [showPinsCoach, setShowPinsCoach] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const venueDeepLinkDoneRef = useRef(false);
  /** Pointer drag: horizontal = multi-event flip; vertical = expand/collapse meta. */
  const slideDragRef = useRef<{
    pointerId: number;
    x: number;
    y: number;
    swiped: boolean;
    axis: "x" | "y" | null;
  } | null>(null);
  const suppressSlideClickRef = useRef(false);

  const filtered = useMemo(
    () => filterMapEvents(initialEvents, when, "all"),
    [initialEvents, when],
  );
  const deepLinkVenue = useMemo(() => {
    const slug = venueFocusSlug?.trim();
    if (!slug) return null;
    const seed = getSeedVenue(slug);
    return seed ? localizeVenue(seed, locale) : null;
  }, [venueFocusSlug, locale]);
  const pins = useMemo(() => {
    const eventPins = withVenueDeepLinkPin(
      buildMapPins(filtered),
      deepLinkVenue,
      deepLinkVenue ? getVenueImageUrl(deepLinkVenue.slug) : undefined,
    );
    if (!hasCruiseShipsToday()) return eventPins;
    const loopPins = buildCruiseLoopMapPins(locale, dict.cruise.loops);
    const shipPins = buildCruiseCallMapPins(initialEvents);
    if (loopPins.length === 0 && shipPins.length === 0) return eventPins;
    return withVisualPinStacks([...eventPins, ...shipPins, ...loopPins]);
  }, [filtered, deepLinkVenue, locale, dict.cruise.loops, initialEvents]);
  const openPin = pins.find((p) => p.id === openPinId) ?? null;
  const citySlug: CitySlug | null =
    area === "north-coast" ? null : area;
  const sheetEventCount = openPin?.events.length ?? 0;
  const sheetMulti = sheetEventCount > 1;
  const sheetEvent =
    openPin?.events[
      Math.min(sheetEventIndex, Math.max(0, sheetEventCount - 1))
    ] ?? null;
  const loopOpen = Boolean(openPin?.loop && sheetEventCount === 0);
  const venueOnlyOpen = Boolean(
    openPin?.venueOnly && sheetEventCount === 0 && !loopOpen,
  );
  const venueOnlyPlace = openPin?.venueOnly
    ? [
        getVenueStreetAddress(openPin.venueOnly.slug),
        openPin.venueOnly.city,
      ]
        .filter(Boolean)
        .join(", ")
    : "";

  useEffect(() => {
    setSheetEventIndex(0);
    // Open meta by default on every pin (mobile + desktop). Swipe down / title
    // tap still collapses to free map height.
    setSheetExpanded(true);
  }, [openPinId]);

  useEffect(() => {
    setShowPinsCoach(!hasSeenOnboarding("map-pins-coached"));
  }, []);

  // Drop the open sheet when the when-filter removes that pin’s events.
  useEffect(() => {
    if (!openPinId) return;
    if (pins.some((pin) => pin.id === openPinId)) return;
    setOpenPinId(null);
    setFocusedPinId(null);
  }, [pins, openPinId]);

  function handleWhenChange(next: MapTimeFilter) {
    if (next === when) return;
    setWhen(next);
    // Same as city change: close the sheet and reframe the current area so
    // the new pin set is visible (don’t stay zoomed on a removed pin).
    clearPinSelection();
    const target = MAP_AREAS[area];
    flyTo(
      area === "north-coast"
        ? { ...target, zoom: resolveDefaultMapZoom() }
        : target,
    );
  }

  // Mirror home’s chosen city/region into the map picker + camera (skip venue deep-links).
  useLayoutEffect(() => {
    if (homeAreaAppliedRef.current) return;
    if (venueFocusSlug?.trim()) return;
    homeAreaAppliedRef.current = true;
    const next = mapAreaFromHomeStorage();
    if (!next) return;
    setArea(next);
    const target = MAP_AREAS[next];
    setCameraFocus({
      ...(next === "north-coast"
        ? { ...target, zoom: resolveDefaultMapZoom() }
        : target),
      key: Date.now(),
    });
  }, [venueFocusSlug]);

  // Venue page “See the area” → open that venue’s pin (event stack or venue-only).
  useEffect(() => {
    const slug = venueFocusSlug?.trim();
    if (!slug || venueDeepLinkDoneRef.current) return;

    const match = pins.find(
      (pin) =>
        pin.venueOnly?.slug === slug ||
        pin.events.some((event) => event.venueSlug === slug),
    );
    if (!match) return;

    venueDeepLinkDoneRef.current = true;
    setFocusedPinId(match.id);
    setOpenPinId(match.id);
  }, [venueFocusSlug, pins]);

  useLayoutEffect(() => {
    if (!openPin) {
      setSheetInsetPx(0);
      return;
    }
    const el = sheetRef.current;
    if (!el) return;
    let raf = 0;
    let lastH = 0;
    const update = () => {
      // Desktop uses a side column beside the map — no bottom-sheet inset.
      if (typeof window !== "undefined" && window.innerWidth >= 640) {
        if (lastH !== 0) {
          lastH = 0;
          setSheetInsetPx(0);
        }
        return;
      }
      const h = Math.round(el.getBoundingClientRect().height);
      // Ignore sub-pixel / font RO noise that was re-triggering map easeTo.
      if (Math.abs(h - lastH) < 8) return;
      lastH = h;
      setSheetInsetPx(h);
    };
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    const ro = new ResizeObserver(schedule);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [openPin, sheetEventIndex, sheetExpanded]);

  function goSheetEvent(next: number) {
    if (!sheetMulti) return;
    setSheetEventIndex(Math.max(0, Math.min(sheetEventCount - 1, next)));
  }

  function closePinSheet() {
    setSheetExpanded(false);
    clearPinSelection();
  }

  function clearPullGestureSuppress() {
    document.documentElement.classList.remove("pull-gesture-suppress");
  }

  useEffect(() => () => clearPullGestureSuppress(), []);

  function onSheetPointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return;
    // Venue / chrome links handle their own taps — don't start a sheet drag.
    if ((e.target as Element | null)?.closest?.("a[href], [data-sheet-swipe-ignore]")) {
      return;
    }
    suppressSlideClickRef.current = false;
    // Block page pull-to-reload for the duration of this card gesture.
    document.documentElement.classList.add("pull-gesture-suppress");
    slideDragRef.current = {
      pointerId: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      swiped: false,
      axis: null,
    };
  }

  function onSheetPointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    const drag = slideDragRef.current;
    if (!drag || drag.pointerId !== e.pointerId || drag.swiped) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (Math.abs(dx) < 12 && Math.abs(dy) < 12) return;

    if (!drag.axis) {
      drag.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      // Horizontal only matters when a pin stacks multiple events.
      if (drag.axis === "x" && !sheetMulti) {
        slideDragRef.current = null;
        clearPullGestureSuppress();
        return;
      }
    }

    drag.swiped = true;
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function onSheetPointerEnd(e: ReactPointerEvent<HTMLDivElement>) {
    const drag = slideDragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    slideDragRef.current = null;
    clearPullGestureSuppress();
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    const axis =
      drag.axis ?? (Math.abs(dx) > Math.abs(dy) ? "x" : "y");

    if (axis === "y") {
      if (Math.abs(dy) < 40) return;
      suppressSlideClickRef.current = true;
      // Swipe up → meta; swipe down → collapse.
      setSheetExpanded(dy < 0);
      return;
    }

    if (!sheetMulti) return;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
    suppressSlideClickRef.current = true;
    goSheetEvent(sheetEventIndex + (dx < 0 ? 1 : -1));
  }

  function clearPinSelection() {
    setFocusedPinId(null);
    setOpenPinId(null);
  }

  function flyTo(target: MapCameraTarget) {
    setCameraFocus({ ...target, key: Date.now() });
  }

  function handleAreaChange(next: MapAreaId) {
    if (showPinsCoach) dismissPinsCoach();
    setArea(next);
    // Keep home ↔ map area in sync for the tab session.
    writeHomeArea(next === "north-coast" ? null : next);
    clearPinSelection();
    const target = MAP_AREAS[next];
    flyTo(
      next === "north-coast"
        ? { ...target, zoom: resolveDefaultMapZoom() }
        : target,
    );
  }

  function dismissPinsCoach() {
    markOnboardingSeen("map-pins-coached");
    setShowPinsCoach(false);
  }

  function handlePinTap(pinId: string | null) {
    if (pinId === null) {
      clearPinSelection();
      return;
    }
    // Second tap on the open pin closes the card (no swing-next).
    if (pinId === openPinId) {
      clearPinSelection();
      return;
    }
    if (showPinsCoach) dismissPinsCoach();
    setFocusedPinId(pinId);
    setOpenPinId(pinId);
  }

  function goAdjacentPin(direction: -1 | 1) {
    if (!openPinId) return;
    const next = adjacentMapPin(pins, openPinId, direction);
    if (!next) return;
    setFocusedPinId(next.id);
    setOpenPinId(next.id);
  }

  const canBrowsePins = pins.length > 1;

  function areaLabel(id: MapAreaId): string {
    if (id === "north-coast") return dict.cities.regionName;
    const city = CITIES.find((c) => c.slug === id);
    return city ? getCityName(city, locale) : id;
  }

  return (
    <div className="flex min-h-[100dvh] flex-col bg-neutral-100 dark:bg-neutral-950 sm:h-[100dvh] sm:overflow-hidden">
      <header
        className={`${PAGE_WIDTH_CLASS} ${PAGE_GUTTER_CLASS} relative z-40 shrink-0 border-b border-neutral-200/80 bg-white/95 pt-3 pb-3 backdrop-blur-xl dark:border-neutral-800 dark:bg-neutral-950/95`}
      >
        <div className="flex items-center gap-2.5 sm:gap-3">
          <IntentLink
            href={`/${locale}`}
            aria-label={dict.nav.home}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-neutral-600 ring-1 ring-neutral-200/80 transition-colors hover:text-orange-600 dark:text-neutral-300 dark:ring-white/12 dark:hover:text-orange-300"
          >
            <House className="h-4 w-4" aria-hidden />
          </IntentLink>

          <div className="min-w-0 flex-1">
            <CityFilterPills
              variant="map"
              locale={locale}
              dict={dict}
              currentSlug={citySlug}
              onSelect={(slug) =>
                handleAreaChange(slug ?? "north-coast")
              }
            />
          </div>

          {hasCruiseShipsToday() ? (
            <CruiseShipEntry variant="icon" dict={dict} locale={locale} />
          ) : null}
        </div>
      </header>

      <div className="relative z-0 flex min-h-0 flex-1 flex-col sm:flex-row sm:overflow-hidden">
        <div className="relative min-h-0 flex-1">
          <div className="north-coast-map absolute inset-0 z-0" data-pull-reload="ignore">
            <NorthCoastMapView
              pins={pins}
              focusedPinId={focusedPinId}
              openPinId={openPinId}
              onPinTap={handlePinTap}
              focus={cameraFocus}
              sheetInsetPx={sheetInsetPx}
            />
          </div>

          <div className="pointer-events-none absolute inset-x-0 top-3 z-10 flex flex-col items-center gap-2 px-4">
            <MapWhenFilter
              value={when}
              onChange={handleWhenChange}
              dict={dict}
              className="pointer-events-auto"
            />
            {pins.length === 0 ? (
              <p className="rounded-2xl bg-white/95 px-4 py-2.5 text-sm font-semibold text-neutral-700 shadow-lg ring-1 ring-neutral-200/80 dark:bg-neutral-900/95 dark:text-neutral-200 dark:ring-white/10">
                {dict.map.empty}
              </p>
            ) : null}
            {showPinsCoach && pins.length > 0 ? (
              <div
                role="status"
                className="pointer-events-auto flex max-w-md items-start gap-2 rounded-2xl bg-white/95 px-3.5 py-2.5 text-sm font-semibold text-neutral-700 shadow-lg ring-1 ring-neutral-200/80 dark:bg-neutral-900/95 dark:text-neutral-200 dark:ring-white/10"
              >
                <p className="min-w-0 flex-1 leading-snug">{dict.map.pinsCoach}</p>
                <button
                  type="button"
                  onClick={dismissPinsCoach}
                  aria-label={dict.map.pinsCoachDismiss}
                  className="shrink-0 rounded-full px-2.5 py-1 text-xs font-bold text-orange-600 ring-1 ring-orange-200/80 transition-colors hover:bg-orange-50 active:scale-95 dark:text-orange-300 dark:ring-orange-400/30 dark:hover:bg-orange-950/50"
                >
                  {dict.map.pinsCoachDismiss}
                </button>
              </div>
            ) : null}
          </div>
        </div>

        {loopOpen && openPin?.loop ? (
          <div
            ref={sheetRef}
            data-map-pin-sheet
            data-pull-reload="ignore"
            className={MAP_PIN_SHEET_CLASS}
            role="dialog"
            aria-label={dict.map.loopPinSheetLabel}
          >
            <div className={MAP_PIN_SHEET_HEADER_CLASS}>
              <h2 className="min-w-0 flex-1 text-base font-extrabold leading-tight text-neutral-900 dark:text-neutral-50 sm:text-lg sm:leading-snug">
                {openPin.loop.title}
              </h2>
              {canBrowsePins ? (
                <PinSheetNav
                  prevLabel={dict.map.prevPin}
                  nextLabel={dict.map.nextPin}
                  onPrev={() => goAdjacentPin(-1)}
                  onNext={() => goAdjacentPin(1)}
                  className="sm:hidden"
                />
              ) : null}
              <button
                type="button"
                onClick={closePinSheet}
                aria-label={dict.detail.close}
                className="flex h-8 w-8 shrink-0 items-center justify-center self-center rounded-full bg-neutral-100 text-neutral-800 ring-1 ring-neutral-300 transition-colors hover:bg-white hover:ring-orange-400 hover:text-orange-600 active:scale-95 dark:bg-neutral-800 dark:text-neutral-100 dark:ring-white/20 dark:hover:bg-neutral-700 dark:hover:ring-orange-400/70 dark:hover:text-orange-300 sm:h-9 sm:w-9"
              >
                <X className="h-4 w-4" strokeWidth={2.5} aria-hidden />
              </button>
            </div>
            <div className={MAP_PIN_SHEET_BODY_CLASS}>
              <p className="mb-1.5 text-[10px] font-bold uppercase leading-none tracking-wide text-sky-600 sm:mb-2 sm:text-[11px] dark:text-sky-300">
                {fillTemplate(dict.map.loopHere, {
                  count: String(openPin.loop.stopCount),
                })}
                <span className="ml-1.5 tabular-nums text-sky-500/80 dark:text-sky-400/80">
                  {fillTemplate(dict.cruise.itineraryMinutes, {
                    minutes: String(openPin.loop.minutes),
                  })}
                </span>
              </p>
              {openPin.thumbUrl ? (
                <div className="relative mb-2 overflow-hidden rounded-2xl bg-neutral-100 dark:bg-neutral-800">
                  <EventImage
                    src={openPin.thumbUrl}
                    alt=""
                    sizes="(max-width: 640px) 100vw, 400px"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              ) : null}
              <p className="mb-2 text-sm leading-snug text-neutral-600 dark:text-neutral-300 sm:mb-3">
                {openPin.loop.body}
              </p>
              <Link
                href={openPin.loop.href}
                prefetch={false}
                className="flex min-h-10 w-full items-center justify-center rounded-2xl bg-orange-500 px-4 text-sm font-bold leading-none text-white transition-colors hover:bg-orange-600 sm:min-h-11"
              >
                {dict.map.openLoop}
              </Link>
            </div>
            {canBrowsePins ? (
              <div className={`hidden sm:block ${MAP_PIN_SHEET_FOOTER_CLASS}`}>
                <PinBrowseRow
                  prevLabel={dict.map.prevPin}
                  nextLabel={dict.map.nextPin}
                  onPrev={() => goAdjacentPin(-1)}
                  onNext={() => goAdjacentPin(1)}
                  className="mt-0"
                />
              </div>
            ) : null}
          </div>
        ) : null}

        {openPin && sheetEvent ? (
          <div
            ref={sheetRef}
            data-map-pin-sheet
            data-pull-reload="ignore"
            className={MAP_PIN_SHEET_CLASS}
            role="dialog"
            aria-label={dict.map.pinSheetLabel}
            aria-expanded={sheetExpanded}
          >
            <div className={MAP_PIN_SHEET_HEADER_CLASS}>
              <h2 className="min-w-0 flex-1 text-base font-extrabold leading-tight text-neutral-900 dark:text-neutral-50 sm:text-lg sm:leading-snug">
                <span className="block sm:hidden">
                  <button
                    type="button"
                    onClick={() => setSheetExpanded((open) => !open)}
                    aria-expanded={sheetExpanded}
                    className="line-clamp-2 w-full text-left touch-manipulation active:opacity-80"
                  >
                    {sheetEvent.title}
                  </button>
                </span>
                <span className="hidden sm:block">
                  <span className="line-clamp-2">{sheetEvent.title}</span>
                </span>
              </h2>
              <button
                type="button"
                data-sheet-swipe-ignore
                onClick={closePinSheet}
                aria-label={dict.detail.close}
                className="flex h-8 w-8 shrink-0 items-center justify-center self-center rounded-full bg-neutral-100 text-neutral-800 ring-1 ring-neutral-300 transition-colors hover:bg-white hover:ring-orange-400 hover:text-orange-600 active:scale-95 dark:bg-neutral-800 dark:text-neutral-100 dark:ring-white/20 dark:hover:bg-neutral-700 dark:hover:ring-orange-400/70 dark:hover:text-orange-300 sm:h-9 sm:w-9"
              >
                <X className="h-4 w-4" strokeWidth={2.5} aria-hidden />
              </button>
            </div>

            <div className={MAP_PIN_SHEET_BODY_CLASS}>
              <div className="mb-1.5 flex items-center gap-2 sm:mb-2">
                <p className="min-w-0 flex-1 text-[10px] font-bold uppercase leading-none tracking-wide text-orange-500 sm:text-[11px]">
                  {(sheetEventCount === 1
                    ? dict.map.eventHere
                    : dict.map.eventsHere
                  ).replace("{count}", String(sheetEventCount))}
                  <span className="ml-1.5 tabular-nums text-orange-400">
                    {sheetEventIndex + 1}/{sheetEventCount}
                  </span>
                </p>
                {sheetMulti ? (
                  <div className="flex shrink-0 items-center gap-1.5">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        data-sheet-swipe-ignore
                        aria-label="Previous event"
                        disabled={sheetEventIndex <= 0}
                        onClick={() => goSheetEvent(sheetEventIndex - 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 text-neutral-800 ring-1 ring-neutral-200/90 transition-colors enabled:hover:bg-neutral-200 disabled:opacity-35 dark:bg-neutral-800 dark:text-neutral-100 dark:ring-white/12 dark:enabled:hover:bg-neutral-700"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden />
                      </button>
                      <button
                        type="button"
                        data-sheet-swipe-ignore
                        aria-label="Next event"
                        disabled={sheetEventIndex >= sheetEventCount - 1}
                        onClick={() => goSheetEvent(sheetEventIndex + 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 text-neutral-800 ring-1 ring-neutral-200/90 transition-colors enabled:hover:bg-neutral-200 disabled:opacity-35 dark:bg-neutral-800 dark:text-neutral-100 dark:ring-white/12 dark:enabled:hover:bg-neutral-700"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      {openPin.events.map((event, i) => (
                        <button
                          key={event.id}
                          type="button"
                          aria-label={`${i + 1}/${sheetEventCount}`}
                          onClick={() => goSheetEvent(i)}
                          className={`h-1.5 rounded-full transition-all ${
                            i === sheetEventIndex
                              ? "w-4 bg-orange-500"
                              : "w-1.5 bg-neutral-300 dark:bg-neutral-600"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>

              <div
                className={`overflow-hidden touch-none ${
                  sheetMulti
                    ? "cursor-grab active:cursor-grabbing select-none"
                    : "cursor-grab active:cursor-grabbing"
                }`}
                onPointerDown={onSheetPointerDown}
                onPointerMove={onSheetPointerMove}
                onPointerUp={onSheetPointerEnd}
                onPointerCancel={onSheetPointerEnd}
                onClickCapture={(e) => {
                  if (!suppressSlideClickRef.current) return;
                  suppressSlideClickRef.current = false;
                  e.preventDefault();
                  e.stopPropagation();
                }}
              >
                <div
                  className="flex transition-transform duration-300 ease-out will-change-transform"
                  style={{
                    transform: `translate3d(-${sheetEventIndex * 100}%, 0, 0)`,
                  }}
                >
                  {openPin.events.map((event) => (
                    <div key={event.id} className="w-full shrink-0">
                      <EventCard
                        event={event}
                        dict={dict}
                        locale={locale}
                        view="cards"
                        compact
                        mediaOnly
                        mediaExpanded={sheetExpanded}
                        onMediaActivate={() => setSheetExpanded(true)}
                        showEnlarge
                        returnTo={`/${locale}/map`}
                        returnTitle={areaLabel(area)}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className={sheetExpanded ? "block" : "hidden sm:block"}>
                <MapPinSheetDetails
                  event={sheetEvent}
                  pinEvents={openPin.events}
                  locale={locale}
                  dict={dict}
                />
              </div>
              {cruiseCallPlanHref(locale, sheetEvent.id) ? (
                <div className="mt-2 flex flex-col gap-2">
                  <Link
                    href={cruiseCallPlanHref(locale, sheetEvent.id)!}
                    prefetch={false}
                    className="flex min-h-10 w-full items-center justify-center rounded-2xl bg-sky-600 px-4 text-sm font-bold leading-none text-white transition-colors hover:bg-sky-700 sm:min-h-11"
                  >
                    {dict.cruise.planThisShip}
                  </Link>
                  {cruiseCallAshoreHref(locale, sheetEvent.id) ? (
                    <Link
                      href={cruiseCallAshoreHref(locale, sheetEvent.id)!}
                      prefetch={false}
                      className="flex min-h-10 w-full items-center justify-center rounded-2xl border border-neutral-300 px-4 text-sm font-bold leading-none text-neutral-800 transition-colors hover:border-sky-400 hover:text-sky-800 dark:border-neutral-600 dark:text-neutral-100 sm:min-h-11"
                    >
                      {dict.cruise.ashoreToday}
                    </Link>
                  ) : null}
                </div>
              ) : null}
            </div>

            {canBrowsePins ? (
              <div className={MAP_PIN_SHEET_FOOTER_CLASS}>
                <PinBrowseRow
                  prevLabel={dict.map.prevPin}
                  nextLabel={dict.map.nextPin}
                  onPrev={() => goAdjacentPin(-1)}
                  onNext={() => goAdjacentPin(1)}
                  className="mt-0"
                />
              </div>
            ) : null}
          </div>
        ) : null}

        {venueOnlyOpen && openPin?.venueOnly ? (
          <div
            ref={sheetRef}
            data-map-pin-sheet
            data-pull-reload="ignore"
            className={MAP_PIN_SHEET_CLASS}
            role="dialog"
            aria-label={dict.map.venuePinSheetLabel}
          >
            <div className={`${MAP_PIN_SHEET_HEADER_CLASS} mb-1.5`}>
              <p className="min-w-0 flex-1 truncate text-sm font-extrabold leading-tight text-neutral-900 dark:text-neutral-50 sm:text-base">
                {openPin.venueOnly.name}
              </p>
              {canBrowsePins ? (
                <PinSheetNav
                  prevLabel={dict.map.prevPin}
                  nextLabel={dict.map.nextPin}
                  onPrev={() => goAdjacentPin(-1)}
                  onNext={() => goAdjacentPin(1)}
                  className="sm:hidden"
                />
              ) : null}
              <button
                type="button"
                onClick={closePinSheet}
                aria-label={dict.detail.close}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-800 ring-1 ring-neutral-300 transition-colors hover:bg-white hover:ring-orange-400 hover:text-orange-600 active:scale-95 dark:bg-neutral-800 dark:text-neutral-100 dark:ring-white/20 dark:hover:bg-neutral-700 dark:hover:ring-orange-400/70 dark:hover:text-orange-300 sm:h-9 sm:w-9"
              >
                <X className="h-4 w-4" strokeWidth={2.5} aria-hidden />
              </button>
            </div>
            <div className={MAP_PIN_SHEET_BODY_CLASS}>
              {venueOnlyPlace ? (
                <p className="mb-1.5 flex items-start gap-1.5 text-sm leading-tight text-neutral-600 dark:text-neutral-300 sm:mb-2 sm:leading-snug">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  <span>{venueOnlyPlace}</span>
                </p>
              ) : null}
              <p className="mb-2 text-sm leading-tight text-neutral-600 dark:text-neutral-300 sm:mb-3 sm:leading-snug">
                {dict.map.venueNoEvents}
              </p>
              <Link
                href={venueDetailPath(locale, openPin.venueOnly.slug)}
                prefetch={false}
                className="flex min-h-10 w-full items-center justify-center rounded-2xl bg-orange-500 px-4 text-sm font-bold leading-none text-white transition-colors hover:bg-orange-600 sm:min-h-11"
              >
                {dict.map.openVenue}
              </Link>
            </div>
            {canBrowsePins ? (
              <div className={`hidden sm:block ${MAP_PIN_SHEET_FOOTER_CLASS}`}>
                <PinBrowseRow
                  prevLabel={dict.map.prevPin}
                  nextLabel={dict.map.nextPin}
                  onPrev={() => goAdjacentPin(-1)}
                  onNext={() => goAdjacentPin(1)}
                  className="mt-0"
                />
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
