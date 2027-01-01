"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AtSign,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  Phone,
} from "lucide-react";
import type { Event, Venue, VenueAssessment } from "@/lib/types";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { HolidayHoursBanner } from "@/components/HolidayHoursBanner";
import { VenueEventList } from "@/components/VenueEventList";
import { VenueDetailActions } from "@/components/VenueDetailActions";
import { StickyListHeader } from "@/components/StickyListHeader";
import {
  useVenueDirections,
  VenueDirectionsForm,
  VenueMapPanel,
} from "@/components/VenueDirectionsSection";
import { VenueAssessmentBlock } from "@/components/VenueAssessmentBlock";
import { EventImage } from "@/components/EventImage";
import { ImageStoryEnlarge } from "@/components/ImageStoryEnlarge";
import { IntentLink, warmRoutesIdle } from "@/components/IntentLink";
import { useStreetViewAvailable } from "@/hooks/useStreetViewAvailable";
import { lastHomePath } from "@/lib/cities";
import { hasMapCoords } from "@/lib/event-coords";
import { isPastOneOffEvent } from "@/lib/event-dates";
import {
  eventDetailPath,
  eventIdFromPath,
  isCruiseReturnPath,
  rememberReturnPath,
  resolveBackLabel,
  takeOpenVenueDirections,
  takeReturnPath,
} from "@/lib/event-navigation";
import { formatPhoneTel } from "@/lib/event-phone";
import { navigateBackSoft, navigateSoft } from "@/lib/nav-feedback";
import {
  PAGE_SHELL_DETAIL_CLASS,
  VENUE_PLACE_CARD_HEIGHT_MOBILE_CLASS,
} from "@/lib/page-shell";
import { fillTemplate } from "@/lib/seo";
import { trackEvent } from "@/lib/analytics";
import { buildVenueGlance } from "@/lib/venue-glance";
import { isDetailNavPath } from "@/lib/scope-listing";
import { scrollBelowStickyStack } from "@/lib/list-scroll";
import {
  getVenueGallerySlides,
  getVenueHeroImageUrl,
  getVenueHeroObjectPosition,
} from "@/lib/venue-images";
import { useForegroundRefresh } from "@/hooks/useForegroundRefresh";
import { NearbyTonight, PocketPlaceHint } from "@/components/NearbyTonight";
import type { NearbyTonightResult } from "@/lib/nearby-events";
import { getPocketForVenueSlug } from "@/lib/walkable-pockets";
import { filterByVenueSlug } from "@/lib/geo";
import {
  isRestaurantWeekParticipantVenue,
  RESTAURANT_WEEK_2026_ID,
} from "@/lib/restaurant-week";
import { eventsMapPath, rememberMapVenueFocus } from "@/lib/map-style";

interface VenuePageProps {
  venue: Venue;
  locale: Locale;
  dict: Dictionary;
  initialExpanded?: boolean;
  assessment?: VenueAssessment | null;
  nearbyTonight?: NearbyTonightResult | null;
  /** SSR schedule — paint immediately; client only soft-refreshes. */
  initialEvents?: Event[];
}

function normalizeExternalUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return trimmed;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

const venueActionClass =
  "flex min-h-11 flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-center touch-manipulation transition-colors active:scale-[0.98] bg-neutral-100/90 text-neutral-600 hover:bg-neutral-200/80 hover:text-neutral-900 dark:bg-neutral-800/80 dark:text-neutral-300 dark:hover:bg-neutral-700 dark:hover:text-neutral-100";

export function VenuePage({
  venue,
  locale,
  dict,
  initialExpanded = false,
  assessment = null,
  nearbyTonight = null,
  initialEvents = [],
}: VenuePageProps) {
  const router = useRouter();
  const [events, setEvents] = useState<Event[]>(() =>
    filterByVenueSlug(initialEvents, venue.slug),
  );
  const [loading, setLoading] = useState(() => initialEvents.length === 0);
  const [plannerOpen, setPlannerOpen] = useState(false);
  const [areaViewOpen, setAreaViewOpen] = useState(false);
  const streetViewAvailable = useStreetViewAvailable(venue.lat, venue.lng);
  const canShowMap = hasMapCoords(venue);
  const placeCardRef = useRef<HTMLElement>(null);
  const mapSectionRef = useRef<HTMLDivElement>(null);
  const stickyMapRef = useRef<HTMLDivElement>(null);
  const directionsFormRef = useRef<HTMLElement>(null);
  const directions = useVenueDirections(venue, dict);

  function applyVenueEvents(incoming: Event[]) {
    setEvents(filterByVenueSlug(incoming, venue.slug));
  }

  /** Soft refresh merges by id so a stale API/CDN payload cannot shrink SSR. */
  function mergeVenueEvents(incoming: Event[]) {
    const next = filterByVenueSlug(incoming, venue.slug);
    setEvents((prev) => {
      if (next.length === 0) return prev;
      const byId = new Map(prev.map((event) => [event.id, event]));
      for (const event of next) byId.set(event.id, event);
      return Array.from(byId.values());
    });
  }

  function loadEvents(mode: "replace" | "merge" = "replace") {
    return fetch(
      `/api/events?locale=${locale}&venue=${venue.slug}&includePast=1`,
    )
      .then((r) => r.json())
      .then((d: { events?: Event[] }) => {
        if (mode === "merge") mergeVenueEvents(d.events ?? []);
        else applyVenueEvents(d.events ?? []);
      })
      .catch(() => {
        if (mode === "replace" && initialEvents.length === 0) setEvents([]);
      });
  }

  const refreshEvents = useCallback(() => {
    setLoading(true);
    loadEvents("replace").finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- venue.slug / locale drive URL
  }, [locale, venue.slug]);

  const softRefreshEvents = useCallback(() => {
    void loadEvents("merge");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale, venue.slug]);

  // Trust SSR when present — only fetch on mount if the schedule arrived empty.
  useEffect(() => {
    if (initialEvents.length > 0) {
      applyVenueEvents(initialEvents);
      setLoading(false);
      return;
    }
    refreshEvents();
  }, [initialEvents, refreshEvents]);

  useForegroundRefresh(softRefreshEvents);

  const listReturnTo = `/${locale}/venue/${venue.slug}`;
  const [returnTo, setReturnTo] = useState<string | null>(null);
  const [returnTitle, setReturnTitle] = useState<string | null>(null);
  const [fallbackHref, setFallbackHref] = useState(`/${locale}`);
  const returnEventId = eventIdFromPath(returnTo);
  const glance = useMemo(
    () => buildVenueGlance(events, locale, returnEventId),
    [events, locale, returnEventId],
  );
  const heroImageUrl =
    getVenueHeroImageUrl(venue.slug) ?? venue.imageUrl?.split("?")[0];
  const heroObjectPosition = getVenueHeroObjectPosition(venue.slug);
  const heroSlides = useMemo(() => {
    const gallery = getVenueGallerySlides(venue.slug);
    if (gallery.length > 0) return gallery;
    return heroImageUrl
      ? [{ imageUrl: heroImageUrl, objectPosition: heroObjectPosition }]
      : [];
  }, [venue.slug, heroImageUrl, heroObjectPosition]);
  const multiHero = heroSlides.length > 1;
  const heroScrollerRef = useRef<HTMLDivElement>(null);
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const activeHeroSlide = heroSlides[heroSlideIndex] ?? heroSlides[0];
  const canHeroPrev = multiHero && heroSlideIndex > 0;
  const canHeroNext = multiHero && heroSlideIndex < heroSlides.length - 1;

  const syncHeroSlideFromScroll = useCallback(() => {
    const el = heroScrollerRef.current;
    if (!el || heroSlides.length < 2) return;
    const width = el.clientWidth || 1;
    const next = Math.round(el.scrollLeft / width);
    setHeroSlideIndex(Math.max(0, Math.min(heroSlides.length - 1, next)));
  }, [heroSlides.length]);

  useEffect(() => {
    const el = heroScrollerRef.current;
    if (!el || !multiHero) return;
    const onScroll = () => syncHeroSlideFromScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [multiHero, syncHeroSlideFromScroll]);

  useEffect(() => {
    setHeroSlideIndex(0);
    const el = heroScrollerRef.current;
    if (el) el.scrollTo({ left: 0 });
  }, [venue.slug]);

  function goToHeroSlide(index: number) {
    const el = heroScrollerRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(heroSlides.length - 1, index));
    el.scrollTo({ left: clamped * el.clientWidth, behavior: "smooth" });
    setHeroSlideIndex(clamped);
  }

  useEffect(() => {
    trackEvent("view_venue", { venue_slug: venue.slug, city: venue.city });
  }, [venue.slug, venue.city]);

  useEffect(() => {
    const stored = takeReturnPath(locale);
    if (stored?.path) {
      setReturnTo(stored.path);
      setReturnTitle(stored.title ?? null);
    } else {
      setReturnTo(null);
      setReturnTitle(null);
      setFallbackHref(lastHomePath(locale));
    }
  }, [locale]);

  function openDirectionsMode() {
    if (!canShowMap) return;
    trackEvent("get_directions", {
      content_type: "venue",
      venue_slug: venue.slug,
    });
    setPlannerOpen(true);
    // Same tap as the permission prompt so the browser will share GPS,
    // then the existing directions hook draws the driving route on the map.
    directions.handleUseMyLocation();
  }

  // Event → venue “directions” intent (sessionStorage; `?directions=1` is 301-stripped).
  useEffect(() => {
    if (!takeOpenVenueDirections()) return;
    openDirectionsMode();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- one-shot deep-link on mount
  }, [venue.slug]);

  const backHref = returnTo ?? fallbackHref;
  const backLabel = resolveBackLabel(locale, backHref, dict, returnTitle);

  // Warm back + home while the venue page is open — house/back exits remount lists.
  useEffect(() => {
    const home = `/${locale}`;
    const rememberedHome = lastHomePath(locale);
    return warmRoutesIdle(
      router,
      [backHref, home, rememberedHome === home ? "" : rememberedHome],
      3,
    );
  }, [backHref, locale, router]);

  function handleBack() {
    // Detail→detail (e.g. event → venue) and cruise shore-day: push to the
    // remembered path. Other list→venue: history.back() keeps list scroll.
    if (returnTo && (isDetailNavPath(returnTo) || isCruiseReturnPath(returnTo))) {
      navigateSoft(router, returnTo);
      return;
    }
    if (returnTo && typeof window !== "undefined" && window.history.length > 1) {
      navigateBackSoft(router);
      return;
    }
    navigateSoft(router, backHref);
  }

  // After route work starts or a route draws, keyboard / autofill / zoom settle
  // can leave the form under the sticky map — especially when the OS address
  // suggestion keeps the keyboard open longer than a typed submit.
  useLayoutEffect(() => {
    if (!plannerOpen || (!directions.route && !directions.busy)) return;

    const revealForm = () => {
      scrollBelowStickyStack(
        directionsFormRef.current,
        stickyMapRef.current,
        "auto",
      );
    };

    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(revealForm);
    });

    // Catch keyboard dismiss + resetInputZoom viewport restore (~150ms).
    const timers = [150, 350].map((ms) => window.setTimeout(revealForm, ms));

    const vv = window.visualViewport;
    const onViewport = () => revealForm();
    vv?.addEventListener("resize", onViewport);
    vv?.addEventListener("scroll", onViewport);
    const stopViewport = window.setTimeout(() => {
      vv?.removeEventListener("resize", onViewport);
      vv?.removeEventListener("scroll", onViewport);
    }, 500);

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      timers.forEach((id) => window.clearTimeout(id));
      window.clearTimeout(stopViewport);
      vv?.removeEventListener("resize", onViewport);
      vv?.removeEventListener("scroll", onViewport);
    };
  }, [plannerOpen, directions.route, directions.busy]);

  const websiteUrl = venue.website
    ? normalizeExternalUrl(venue.website)
    : null;
  const instagramUrl = (() => {
    if (!venue.instagram?.trim()) return null;
    const raw = venue.instagram.trim();
    if (/^https?:\/\//i.test(raw)) return raw;
    const handle = raw.replace(/^@/, "").replace(/^instagram\.com\//i, "");
    return `https://instagram.com/${handle}`;
  })();

  const actionCount =
    (venue.phone ? 1 : 0) + (websiteUrl ? 1 : 0) + (instagramUrl ? 1 : 0);
  const walkablePocket =
    nearbyTonight?.pocket ?? getPocketForVenueSlug(venue.slug);
  const mapTakesPhotoSpace = areaViewOpen || plannerOpen;
  const photoEvent = useMemo(() => {
    if (returnEventId) {
      const match = events.find((event) => event.id === returnEventId);
      if (match) return match;
      return {
        id: returnEventId,
        title: returnTitle?.trim() || dict.detail.viewEvent,
      };
    }
    return events.find((event) => !isPastOneOffEvent(event)) ?? null;
  }, [dict.detail.viewEvent, events, returnEventId, returnTitle]);
  const eventHref = photoEvent
    ? eventDetailPath(locale, photoEvent.id)
    : null;
  const eventLabel = photoEvent
    ? `${dict.detail.viewEvent}: ${photoEvent.title}`
    : dict.detail.viewEvent;

  return (
    <>
      <main className="bg-background dark:bg-transparent pb-6">
        <div className={PAGE_SHELL_DETAIL_CLASS}>
          <StickyListHeader
            locale={locale}
            dict={dict}
            backLabel={backLabel}
            onBack={handleBack}
            variant="detail"
          />

          <HolidayHoursBanner dict={dict} />

          <div className="lg:grid lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-start lg:gap-6">
            {/* Place card: photo + map + directions (left column on desktop) */}
            <article
              ref={placeCardRef}
              className={`mt-1 grid ${VENUE_PLACE_CARD_HEIGHT_MOBILE_CLASS} w-full overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-neutral-200/70 dark:bg-neutral-900 dark:ring-neutral-800 lg:sticky lg:top-[calc(var(--sticky-list-header-height,_0px)+0.75rem)] lg:mt-0 lg:h-[calc(100dvh-var(--sticky-list-header-height,_0px)-1.5rem)] lg:rounded-2xl lg:shadow-md ${
                !canShowMap
                  ? "grid-rows-[minmax(0,1fr)]"
                  : mapTakesPhotoSpace
                    ? areaViewOpen && !plannerOpen
                      ? "grid-rows-[minmax(0,1fr)]"
                      : "grid-rows-[minmax(0,1fr)_auto]"
                    : "grid-rows-[minmax(0,1fr)_auto]"
              }`}
            >
              <div
                className={
                  mapTakesPhotoSpace
                    ? "hidden"
                    : "relative min-h-0 overflow-hidden"
                }
              >
                {heroSlides.length > 0 ? (
                  multiHero ? (
                    <>
                      <div
                        ref={heroScrollerRef}
                        className="flex h-full w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                        style={{ WebkitOverflowScrolling: "touch" }}
                        role="region"
                        aria-roledescription="carousel"
                        aria-label={venue.name}
                      >
                        {heroSlides.map((slide, index) => {
                          const pos = slide.objectPosition ?? heroObjectPosition;
                          const img = (
                            <EventImage
                              src={slide.imageUrl}
                              alt=""
                              priority={index === 0}
                              sizes="(max-width: 768px) 100vw, 50vw"
                              className={`h-full w-full object-cover ${pos} ${
                                eventHref
                                  ? "transition-transform duration-500 ease-out group-hover/event:scale-[1.03]"
                                  : ""
                              }`}
                            />
                          );
                          return (
                            <div
                              key={`${slide.imageUrl}-${index}`}
                              className="relative h-full min-w-full shrink-0 grow-0 basis-full snap-center snap-always"
                              aria-hidden={
                                index !== heroSlideIndex ? true : undefined
                              }
                            >
                              {eventHref ? (
                                <IntentLink
                                  href={eventHref}
                                  onClick={() =>
                                    rememberReturnPath(listReturnTo, venue.name)
                                  }
                                  className="group/event absolute inset-0 z-0 block touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
                                  aria-label={eventLabel}
                                  tabIndex={
                                    index !== heroSlideIndex ? -1 : undefined
                                  }
                                >
                                  {img}
                                </IntentLink>
                              ) : (
                                <div className="absolute inset-0">{img}</div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                      {eventHref ? (
                        <IntentLink
                          href={eventHref}
                          onClick={() =>
                            rememberReturnPath(listReturnTo, venue.name)
                          }
                          className={`absolute left-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm transition-colors hover:bg-black/70 touch-manipulation ${
                            canShowMap ? "bottom-[4.75rem]" : "bottom-3"
                          }`}
                          aria-label={eventLabel}
                        >
                          <Calendar className="h-3.5 w-3.5 shrink-0" />
                          {dict.detail.viewEvent}
                        </IntentLink>
                      ) : null}
                      {canHeroPrev ? (
                        <button
                          type="button"
                          className="absolute left-2 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-neutral-900 shadow-lg ring-1 ring-black/10 transition-colors hover:bg-orange-50 touch-manipulation"
                          aria-label="Previous photo"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            goToHeroSlide(heroSlideIndex - 1);
                          }}
                        >
                          <ChevronLeft className="h-5 w-5" aria-hidden />
                        </button>
                      ) : null}
                      {canHeroNext ? (
                        <button
                          type="button"
                          className="absolute right-2 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-neutral-900 shadow-lg ring-1 ring-black/10 transition-colors hover:bg-orange-50 touch-manipulation"
                          aria-label="Next photo"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            goToHeroSlide(heroSlideIndex + 1);
                          }}
                        >
                          <ChevronRight className="h-5 w-5" aria-hidden />
                        </button>
                      ) : null}
                      <div
                        className={`absolute left-1/2 z-30 -translate-x-1/2 rounded-full bg-white px-3 py-1.5 text-xs font-bold tabular-nums text-neutral-800 shadow-lg ring-1 ring-black/10 ${
                          canShowMap ? "bottom-[4.75rem]" : "bottom-3"
                        }`}
                        aria-live="polite"
                        aria-atomic="true"
                      >
                        {heroSlideIndex + 1}/{heroSlides.length}
                      </div>
                    </>
                  ) : eventHref ? (
                    <IntentLink
                      href={eventHref}
                      onClick={() =>
                        rememberReturnPath(listReturnTo, venue.name)
                      }
                      className="group/event absolute inset-0 z-0 block touch-manipulation focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
                      aria-label={eventLabel}
                    >
                      <EventImage
                        src={heroSlides[0].imageUrl}
                        alt=""
                        priority
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className={`h-full w-full object-cover ${heroObjectPosition} transition-transform duration-500 ease-out group-hover/event:scale-[1.03]`}
                      />
                      <span
                        className={`absolute left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm transition-colors group-hover/event:bg-black/70 ${
                          canShowMap ? "bottom-[4.75rem]" : "bottom-3"
                        }`}
                        aria-hidden
                      >
                        <Calendar className="h-3.5 w-3.5 shrink-0" />
                        {dict.detail.viewEvent}
                      </span>
                    </IntentLink>
                  ) : (
                    <EventImage
                      src={heroSlides[0].imageUrl}
                      alt=""
                      priority
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className={`h-full w-full object-cover ${heroObjectPosition}`}
                    />
                  )
                ) : (
                  <div className="flex h-full items-center justify-center bg-gradient-to-br from-orange-500 via-rose-500 to-fuchsia-600">
                    <span className="text-6xl drop-shadow-sm" aria-hidden>
                      {venue.emoji ?? "📍"}
                    </span>
                  </div>
                )}
                {activeHeroSlide ? (
                  <ImageStoryEnlarge
                    src={activeHeroSlide.imageUrl}
                    alt={
                      activeHeroSlide.label
                        ? `${venue.name} — ${activeHeroSlide.label}`
                        : venue.name
                    }
                    enlargeLabel={dict.detail.enlargeImage}
                    closeLabel={dict.detail.close}
                    className={
                      canShowMap
                        ? "!bottom-[4.75rem] right-3"
                        : "bottom-3 right-3"
                    }
                    showOnDesktop
                  />
                ) : null}
                {canShowMap ? (
                  <>
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-32 bg-gradient-to-t from-black/55 via-black/20 to-transparent"
                      aria-hidden
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] flex justify-center p-4">
                      <Link
                        href={eventsMapPath(locale, { venue: venue.slug })}
                        prefetch={false}
                        onClick={() => rememberMapVenueFocus(venue.slug)}
                        className="pointer-events-auto inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 via-rose-500 to-fuchsia-500 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-rose-500/25 touch-manipulation transition-[transform,filter] hover:brightness-105 active:scale-[0.98]"
                      >
                        <MapPin
                          className="h-4 w-4 shrink-0 opacity-95"
                          aria-hidden
                        />
                        {dict.venues.showMap}
                      </Link>
                    </div>
                  </>
                ) : null}
              </div>
              <div
                ref={mapSectionRef}
                className={`min-h-0 [overflow-anchor:none] ${
                  canShowMap && mapTakesPhotoSpace ? "" : "hidden"
                }`}
              >
                <div
                  ref={stickyMapRef}
                  className="h-full min-h-0 overflow-hidden bg-neutral-200 dark:bg-neutral-800"
                >
                  <VenueMapPanel
                    venue={venue}
                    dict={dict}
                    directions={directions}
                    forceReveal={plannerOpen}
                    onReveal={openDirectionsMode}
                    seeAreaHref={eventsMapPath(locale, { venue: venue.slug })}
                    onSeeAreaClick={() => rememberMapVenueFocus(venue.slug)}
                    streetViewOpen={areaViewOpen}
                    onStreetViewChange={setAreaViewOpen}
                    streetViewAvailable={streetViewAvailable}
                    overlayStreetView={false}
                    streetViewInReveal={false}
                    onDismiss={
                      plannerOpen ? () => setPlannerOpen(false) : undefined
                    }
                    dismissTitle={dict.venues.getDirections}
                    className="h-full"
                  />
                </div>
              </div>
              {plannerOpen && canShowMap ? (
                <div id="venue-directions" className="overflow-hidden">
                  <VenueDirectionsForm
                    ref={directionsFormRef}
                    venue={venue}
                    dict={dict}
                    directions={directions}
                    variant="embedded"
                  />
                </div>
              ) : mapTakesPhotoSpace || !canShowMap ? null : (
                <div
                  className={`border-t border-neutral-200/80 dark:border-neutral-800 ${
                    streetViewAvailable ? "grid grid-cols-2" : "grid grid-cols-1"
                  }`}
                >
                  <button
                    type="button"
                    onClick={openDirectionsMode}
                    className={`flex min-h-11 items-center justify-center px-3 py-3 text-sm font-semibold text-neutral-800 touch-manipulation dark:text-neutral-100 ${
                      streetViewAvailable
                        ? "border-r border-neutral-200/80 dark:border-neutral-800"
                        : ""
                    }`}
                  >
                    {dict.venues.getDirections}
                  </button>
                  {streetViewAvailable ? (
                    <button
                      type="button"
                      onClick={() => {
                        trackEvent("open_street_view", { venue_slug: venue.slug });
                        setAreaViewOpen(true);
                      }}
                      className="flex min-h-11 items-center justify-center px-3 py-3 text-sm font-semibold text-neutral-800 touch-manipulation dark:text-neutral-100"
                    >
                      {dict.venues.streetView}
                    </button>
                  ) : null}
                </div>
              )}
            </article>
            <div className="min-w-0 lg:rounded-2xl lg:bg-white lg:px-5 lg:pt-4 lg:pb-6 lg:shadow-md lg:ring-1 lg:ring-neutral-200/60 dark:lg:bg-neutral-900 dark:lg:ring-neutral-800">
              {/* Identity + quick actions */}
              <header className="mt-4 lg:mt-0">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400">
                  {venue.city}
                </p>
                <h1 className="mt-1.5 text-title font-extrabold leading-snug text-neutral-900 dark:text-neutral-100 lg:text-display">
                  {venue.name}
                </h1>
                {glance ? (
                  <IntentLink
                    href={eventDetailPath(locale, glance.eventId)}
                    pendingFeedback
                    onClick={() =>
                      rememberReturnPath(listReturnTo, venue.name)
                    }
                    aria-label={`${dict.detail.viewEvent}: ${glance.headline}`}
                    className="mt-3 block rounded-2xl bg-neutral-100 px-3.5 py-3 ring-1 ring-transparent transition-[transform,box-shadow,background-color,ring-color] duration-200 touch-manipulation [-webkit-tap-highlight-color:transparent] hover:bg-neutral-200/80 hover:ring-orange-400/40 active:scale-[0.99] dark:bg-neutral-800 dark:hover:bg-neutral-700/80 dark:hover:ring-orange-500/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
                  >
                    <p className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                      {glance.headline}
                    </p>
                    {glance.lines.length > 0 ? (
                      <ul className="mt-1.5 space-y-0.5 text-sm font-medium text-neutral-700 dark:text-neutral-200">
                        {glance.lines.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    ) : null}
                    {glance.stale ? (
                      <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-300">
                        {fillTemplate(dict.venues.staleSchedule, {
                          dates: glance.datesLabel,
                        })}
                      </p>
                    ) : null}
                    <span className="mt-2 inline-flex text-sm font-bold text-orange-700 dark:text-orange-300">
                      {dict.detail.viewEvent}
                    </span>
                  </IntentLink>
                ) : null}
                {walkablePocket ? (
                  <PocketPlaceHint
                    pocket={walkablePocket}
                    locale={locale}
                    dict={dict}
                  />
                ) : null}

                {venue.permanentlyClosed ? (
                  <span className="mt-3 inline-flex w-fit items-center rounded-full bg-rose-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-rose-700 ring-1 ring-rose-200 dark:bg-rose-950/40 dark:text-rose-400 dark:ring-rose-900/60">
                    {dict.events.permanentlyClosed}
                  </span>
                ) : venue.temporarilyClosed ? (
                  <span className="mt-3 inline-flex w-fit items-center rounded-full bg-rose-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-rose-700 ring-1 ring-rose-200 dark:bg-rose-950/40 dark:text-rose-400 dark:ring-rose-900/60">
                    {dict.events.temporarilyClosed}
                  </span>
                ) : null}

                {isRestaurantWeekParticipantVenue(venue.slug, locale) ? (
                  <IntentLink
                    href={eventDetailPath(locale, RESTAURANT_WEEK_2026_ID)}
                    onClick={() =>
                      rememberReturnPath(listReturnTo, venue.name)
                    }
                    className="mt-3 inline-flex w-fit items-center rounded-full bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-900 ring-1 ring-amber-200 transition-colors hover:bg-amber-100 dark:bg-amber-950/50 dark:text-amber-200 dark:ring-amber-900/60 dark:hover:bg-amber-950/80"
                  >
                    {dict.venues.restaurantWeekParticipant}
                  </IntentLink>
                ) : null}

                {venue.description ? (
                  <p className="mt-4 text-copy">{venue.description}</p>
                ) : null}
                {assessment ? (
                  <VenueAssessmentBlock
                    assessment={assessment}
                    dict={dict}
                    locale={locale}
                    className={`mb-0 ${venue.description ? "mt-5" : "mt-4"}`}
                  />
                ) : null}

                {actionCount > 0 ? (
                  <div
                    className={`grid gap-2 ${
                      venue.description || assessment ? "mt-5" : "mt-4"
                    } ${
                      actionCount === 3
                        ? "grid-cols-3"
                        : actionCount === 2
                          ? "grid-cols-2"
                          : "grid-cols-1"
                    }`}
                  >
                  {venue.phone ? (
                    <a
                      href={`tel:${formatPhoneTel(venue.phone)}`}
                      onClick={() =>
                        trackEvent("click_call", {
                          content_type: "venue",
                          venue_slug: venue.slug,
                        })
                      }
                      className={venueActionClass}
                    >
                      <Phone className="h-4 w-4" aria-hidden />
                      <span className="text-xs font-bold leading-none">
                        {dict.detail.call}
                      </span>
                    </a>
                  ) : null}
                  {websiteUrl ? (
                    <a
                      href={websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("click_outbound", {
                          content_type: "venue",
                          link_type: "website",
                          venue_slug: venue.slug,
                        })
                      }
                      className={venueActionClass}
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden />
                      <span className="text-xs font-bold leading-none">
                        {dict.venues.website}
                      </span>
                    </a>
                  ) : null}
                  {instagramUrl ? (
                    <a
                      href={instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("click_outbound", {
                          content_type: "venue",
                          link_type: "instagram",
                          venue_slug: venue.slug,
                        })
                      }
                      className={venueActionClass}
                    >
                      <AtSign className="h-4 w-4" aria-hidden />
                      <span className="text-xs font-bold leading-none">
                        {dict.venues.instagram}
                      </span>
                    </a>
                  ) : null}
                  </div>
                ) : null}
              </header>

              <div className="mt-8 lg:mt-6">
                <VenueEventList
                  events={events}
                  loading={loading}
                  dict={dict}
                  locale={locale}
                  emptyMessage={dict.venues.noEvents}
                  sectionTitle={dict.venues.eventsAt}
                  returnTo={listReturnTo}
                  returnTitle={venue.name}
                  initialExpanded={initialExpanded}
                />
              </div>

              {nearbyTonight && nearbyTonight.hits.length > 0 ? (
                <NearbyTonight
                  nearby={nearbyTonight}
                  locale={locale}
                  dict={dict}
                  returnTo={listReturnTo}
                  returnTitle={venue.name}
                  className="mt-4"
                />
              ) : null}

              {/* Sticky Share + Save — same bottom chrome as event detail (no calendar/remind). */}
              <VenueDetailActions venue={venue} locale={locale} dict={dict} />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
