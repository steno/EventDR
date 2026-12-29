"use client";

import {
  startTransition,
  useCallback,
  useDeferredValue,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { EventImage } from "@/components/EventImage";
import { PhotoHero } from "@/components/PhotoHero";
import { CruiseShipEntry } from "@/components/CruiseShipEntry";
import { CategoryGrid } from "@/components/CategoryGrid";
import { CityLocationPicker } from "@/components/CityLocationPicker";
import { CityPrimingSheet } from "@/components/CityPrimingSheet";
import { EventList } from "@/components/EventList";
import { SearchBar } from "@/components/SearchBar";
import { BottomNav } from "@/components/BottomNav";
import { StickyListFilters } from "@/components/StickyListFilters";
import { TimeFilter } from "@/components/TimeFilter";
import { FilteredEventList } from "@/components/FilteredEventList";
import { getHomeAlerts } from "@/lib/alerts";
import { trackEvent } from "@/lib/analytics";
import { LG_MEDIA_QUERY } from "@/lib/breakpoints";
import {
  StickyListHeader,
  StickyPageChrome,
  stickyBackControlClassName,
} from "@/components/StickyListHeader";
import { useSavedEvents } from "@/hooks/useSavedEvents";
import {
  getHomeDiscoverLayout,
  HOME_CHRISTMAS_LIMIT,
  HOME_HALLOWEEN_LIMIT,
  HOME_SEARCH_LIMIT,
  HOME_SEARCH_PAST_DAYS,
  HOME_SPECIALS_LIMIT,
  HOME_WEEKEND_LIMIT,
} from "@/lib/home-layout";
import {
  pickSearchVenueHits,
  searchEvents,
  type FilterTimeRange,
} from "@/lib/filters";
import { isLiveCatalogEvent } from "@/lib/event-dates";
import { PAGE_GUTTER_BLEED_CLASS, PAGE_SHELL_CLASS } from "@/lib/page-shell";
import {
  countEventsByCity,
  eventMatchesCity,
  getCityMeta,
  getCityName,
  getHomeHeroTagline,
  homePathWithArea,
  parseHomeCityParam,
  readHomeArea,
  writeHomeArea,
  clearHomeArea,
  type CitySlug,
} from "@/lib/cities";
import {
  cruiseDayPhase,
  cruisePath,
  CRUISE_PORTS,
  defaultAllAboardForPort,
  hasCruiseShipsToday,
  typicalCruiseCallsForPort,
  isCruisePortSlug,
  parseAllAboardMinutes,
  type CruisePortSlug,
} from "@/lib/cruise";
import { useLiveClockNow } from "@/hooks/useLiveClock";
import type { Event, Venue } from "@/lib/types";
import type { Locale } from "@/i18n/config";
import type { AppTab, Dictionary } from "@/i18n/dictionaries";
import {
  clearCityPrimingHold,
  getOnboardingCopy,
  hasSeenOnboarding,
  holdCityPriming,
  isCityPrimingHeld,
  markOnboardingSeen,
} from "@/lib/onboarding";
import { fillTemplate, cityListingSeo } from "@/lib/seo";
import { buildListingSearchCopy } from "@/lib/search-snippets";
import { filterCatalogForScope } from "@/lib/scope-listing";
import { signalNavDone } from "@/lib/nav-feedback";
import { NETWORK_ONLY_FETCH } from "@/lib/pwa-refresh";
import { allEventsPath, categoryPath } from "@/lib/event-navigation";
import { scrollBehaviorPreference } from "@/lib/list-scroll";
import { warmRoutesIdle } from "@/components/IntentLink";

const SubmitEventSheet = dynamic(
  () =>
    import("@/components/SubmitEventSheet").then((m) => m.SubmitEventSheet),
  { ssr: false },
);

const InstallBanner = dynamic(
  () => import("@/components/InstallBanner").then((m) => m.InstallBanner),
  { ssr: false },
);

const TodayHighlights = dynamic(() =>
  import("@/components/TodayHighlights").then((m) => m.TodayHighlights),
);

const VenueAudienceCards = dynamic(() =>
  import("@/components/VenueAudienceCards").then((m) => m.VenueAudienceCards),
);

const NewsletterSignup = dynamic(() =>
  import("@/components/NewsletterSignup").then((m) => m.NewsletterSignup),
);

const RestaurantWeekPromo = dynamic(() =>
  import("@/components/RestaurantWeekPromo").then((m) => m.RestaurantWeekPromo),
);

import { CruiseDiscover } from "@/components/CruiseDiscover";

const EventCard = dynamic(() =>
  import("@/components/EventCard").then((m) => m.EventCard),
);


interface HomeProps {
  locale: Locale;
  dict: Dictionary;
  initialVenues?: Venue[];
  /** SSR event catalog so home skips a duplicate client Firestore fetch. */
  initialEvents?: Event[];
  /**
   * SSR only shipped rail/slider rows — still soft-fetch `/api/events` +
   * `/api/venues` after paint for search, saved, and city filters.
   */
  hydrateFullCatalog?: boolean;
  /**
   * `?city=` from the server request — keeps first HTML useful without
   * `useSearchParams` (which would blank the page behind Suspense until JS).
   */
  initialCityParam?: string | null;
  /** Shore-day mode from `/[locale]/cruise/[port]`. */
  initialCruisePort?: CruisePortSlug | null;
  initialAllAboardParam?: string | null;
  /** Share/save scores for Local / Visitor favorite ranking. */
  venueEngagementScores?: Record<string, number> | null;
}

/**
 * Home must SSR real markup for Slow 3G. Avoid `useSearchParams` here — it
 * suspends and used to ship behind `fallback={null}`, so users stared at the
 * logo for ~30s waiting on JS. City comes from the server; client URL sync
 * uses window + popstate.
 */
export function Home({
  locale,
  dict,
  initialVenues,
  initialEvents = [],
  hydrateFullCatalog = false,
  initialCityParam = null,
  initialCruisePort = null,
  initialAllAboardParam = null,
  venueEngagementScores = null,
}: HomeProps) {
  return (
    <HomeApp
      locale={locale}
      dict={dict}
      initialVenues={initialVenues}
      initialEvents={initialEvents}
      hydrateFullCatalog={hydrateFullCatalog}
      venueEngagementScores={venueEngagementScores}
      cityQuery={initialCityParam}
      initialCruisePort={initialCruisePort}
      initialAllAboardParam={initialAllAboardParam}
    />
  );
}

function HomeApp({
  locale,
  dict,
  initialVenues,
  initialEvents = [],
  hydrateFullCatalog = false,
  cityQuery: cityQueryProp,
  initialCruisePort = null,
  initialAllAboardParam = null,
  venueEngagementScores = null,
}: HomeProps & { cityQuery: string | null }) {
  const router = useRouter();
  const now = useLiveClockNow();
  const [cityQuery, setCityQuery] = useState(cityQueryProp);
  const [tab, setTab] = useState<AppTab>("discover");
  const [searchQuery, setSearchQuery] = useState("");
  /** Home All keeps discover rails; Today / Tomorrow / Weekend filter in place. */
  const [homeTimeRange, setHomeTimeRange] = useState<FilterTimeRange>("all");
  const deferredSearchQuery = useDeferredValue(searchQuery);
  /** Keep the input responsive — catalog filter work runs as a transition. */
  const updateSearchQuery = useCallback((value: string) => {
    startTransition(() => setSearchQuery(value));
  }, []);
  const lastSearchTracked = useRef("");
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const mobileSearchRef = useRef<HTMLInputElement>(null);
  const mobileSearchPanelId = useId();
  const [submitOpen, setSubmitOpen] = useState(false);
  const [allEvents, setAllEvents] = useState<Event[]>(() => initialEvents);
  const [venues, setVenues] = useState<Venue[]>(() => initialVenues ?? []);
  const [refreshKey, setRefreshKey] = useState(0);
  const [cityPrimingOpen, setCityPrimingOpen] = useState(false);
  const [cruisePort, setCruisePort] = useState<CruisePortSlug | null>(() =>
    initialCruisePort && hasCruiseShipsToday() ? initialCruisePort : null,
  );
  const [allAboardMinutes, setAllAboardMinutes] = useState(() =>
    parseAllAboardMinutes(
      initialAllAboardParam,
      initialCruisePort
        ? defaultAllAboardForPort(initialCruisePort)
        : undefined,
    ),
  );
  const [cruiseSailed, setCruiseSailed] = useState(false);

  useEffect(() => {
    if (!cruisePort) {
      setCruiseSailed(false);
      return;
    }
    const tick = () => {
      setCruiseSailed(
        cruiseDayPhase(CRUISE_PORTS[cruisePort], allAboardMinutes) === "sailed",
      );
    };
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, [cruisePort, allAboardMinutes]);

  useEffect(() => {
    if (initialVenues?.length) {
      setVenues(initialVenues);
    }
    if (!hydrateFullCatalog) {
      if (initialVenues?.length) return;
      if (venues.length > 0) return;
    }
    let cancelled = false;
    fetch(`/api/venues?locale=${locale}`, NETWORK_ONLY_FETCH)
      .then((r) => r.json())
      .then((d: { venues?: Venue[] }) => {
        if (!cancelled) setVenues(d.venues ?? []);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
    // venues.length only gates the non-hydrate empty case on first mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialVenues, locale, hydrateFullCatalog]);
  /**
   * Local area override — wins over URL city.
   * Used for session restore on bare `/[locale]` and for chip clicks so we can
   * update the URL with history.replaceState (no RSC soft-nav flash).
   */
  const [localArea, setLocalArea] = useState<{
    city: CitySlug | null;
    areaChosen: boolean;
  } | null>(null);

  // Keep city in sync with the address bar without useSearchParams (no suspend).
  useLayoutEffect(() => {
    const readCity = () =>
      new URLSearchParams(window.location.search).get("city");
    const readCruise = () => {
      const match = window.location.pathname.match(
        /\/(?:en|es|fr)\/cruise\/([^/?#]+)/,
      );
      const port = match?.[1];
      const aboard = new URLSearchParams(window.location.search).get("allAboard");
      return {
        port: isCruisePortSlug(port) ? port : null,
        aboard,
      };
    };

    const syncFromUrl = () => {
      setCityQuery(readCity());
      const cruise = readCruise();
      setCruisePort(cruise.port);
      if (!cruise.port) return;
      setAllAboardMinutes(
        cruise.aboard
          ? parseAllAboardMinutes(cruise.aboard)
          : defaultAllAboardForPort(cruise.port),
      );
    };

    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);

  const urlArea = useMemo(
    () => parseHomeCityParam(cityQuery),
    [cityQuery],
  );

  // Restore a remembered city when a content back link lands on bare `/[locale]`.
  // Apply state + history before paint; avoid router.replace (extra RSC = second load).
  useLayoutEffect(() => {
    if (cruisePort) return;
    if (cityQuery) {
      // Explicit city in the URL. Keep a chip override if we already set one
      // via history.replaceState (Next searchParams stay stale until a real nav).
      setLocalArea((prev) => (prev?.areaChosen ? prev : null));
      return;
    }
    const stored = readHomeArea();
    if (!stored.areaChosen || stored.city == null) {
      setLocalArea(null);
      return;
    }
    setLocalArea(stored);
    const href = homePathWithArea(locale, stored.city, true);
    window.history.replaceState(window.history.state ?? null, "", href);
    setCityQuery(new URLSearchParams(href.split("?")[1] ?? "").get("city"));
  }, [locale, cityQuery, cruisePort]);

  // Prefer localArea so chip clicks filter instantly without waiting on (or
  // triggering) a Next soft navigation.
  const selectedCity = localArea?.areaChosen ? localArea.city : urlArea.city;
  const areaChosen = Boolean(localArea?.areaChosen) || urlArea.areaChosen;

  // Open before paint — no delayed flash of home. A session hold (set when
  // switching language in the sheet) restores the overlay across remounts.
  useLayoutEffect(() => {
    if (cruisePort) {
      clearCityPrimingHold();
      setCityPrimingOpen(false);
      return;
    }
    const held = isCityPrimingHeld();
    const needsPrime =
      held || (!areaChosen && !hasSeenOnboarding("city-primed"));
    if (needsPrime) {
      if (held) holdCityPriming(); // re-apply html overlay for the remount gap
      setCityPrimingOpen(true);
      return;
    }
    clearCityPrimingHold();
    setCityPrimingOpen(false);
  }, [areaChosen, cruisePort]);

  const setArea = useCallback(
    (slug: CitySlug | null) => {
      setCruisePort(null);
      setLocalArea({ city: slug, areaChosen: true });
      // Same pattern as session restore: update the address bar without an RSC
      // round-trip. router.replace(?city=…) was flashing the whole home shell.
      const href = homePathWithArea(locale, slug, true);
      window.history.replaceState(window.history.state ?? null, "", href);
      setCityQuery(new URLSearchParams(href.split("?")[1] ?? "").get("city"));
      // Match list filters — new area content starts from the top of home.
      window.scrollTo({ top: 0, behavior: scrollBehaviorPreference() });
    },
    [locale],
  );

  /** Leave shore-day without remounting Home via RSC (keeps events in memory). */
  const leaveCruise = useCallback(
    (city: CitySlug | null, areaChosen: boolean) => {
      setCruisePort(null);
      setSearchQuery("");
      if (areaChosen) {
        setLocalArea({ city, areaChosen: true });
        writeHomeArea(city);
      } else {
        setLocalArea(null);
        clearHomeArea();
      }
      const href = homePathWithArea(locale, city, areaChosen);
      window.history.replaceState(window.history.state ?? null, "", href);
      setCityQuery(new URLSearchParams(href.split("?")[1] ?? "").get("city"));
      signalNavDone();
    },
    [locale],
  );

  // Empty MITUR day at both piers (or midnight rollover): leave shore day.
  useEffect(() => {
    if (!cruisePort) return;
    if (hasCruiseShipsToday(now)) return;
    leaveCruise("puerto-plata", true);
  }, [cruisePort, leaveCruise, now]);

  // Persist area: explicit ?city=, or bare home as North Coast default.
  useEffect(() => {
    if (areaChosen) {
      writeHomeArea(selectedCity);
      return;
    }
    writeHomeArea(null);
  }, [areaChosen, selectedCity]);

  const { filterSaved, reconcileWithEvents, ready: savedReady } = useSavedEvents();
  const [eventsReady, setEventsReady] = useState(false);

  // Area and port switches use replaceState, so Next never replaces <title>.
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (cruisePort) {
      const portName =
        cruisePort === "taino-bay"
          ? dict.cruise.tainoBay
          : dict.cruise.amberCove;
      document.title = fillTemplate(dict.cruise.metaTitle, { port: portName });
      return;
    }
    // Wait for the full catalog so a city count is not the first-paint rail slice.
    if (!eventsReady) return;
    const liveForTitle = allEvents.filter((event) =>
      isLiveCatalogEvent(event, now),
    );
    if (selectedCity) {
      const city = getCityMeta(selectedCity);
      if (!city) return;
      document.title = cityListingSeo(
        locale,
        city,
        filterCatalogForScope(liveForTitle, { citySlug: selectedCity }),
      ).title;
      return;
    }
    const homeTitle = buildListingSearchCopy(locale, liveForTitle, {
      kind: "home",
      place: "Puerto Plata",
      scope: "region",
    })?.title;
    if (homeTitle) document.title = homeTitle;
  }, [cruisePort, dict.cruise, locale, allEvents, eventsReady, selectedCity, now]);

  const handleEventsLoaded = useCallback((events: Event[]) => {
    setAllEvents(events);
    setEventsReady(true);
    reconcileWithEvents(events);
  }, [reconcileWithEvents]);

  useEffect(() => {
    if (allEvents.length > 0) reconcileWithEvents(allEvents);
  }, [allEvents, reconcileWithEvents]);

  const handleSubmitted = useCallback((event: Event, pending?: boolean) => {
    if (!pending) {
      setAllEvents((prev) => [event, ...prev]);
    }
    setRefreshKey((k) => k + 1);
    setTab("discover");
  }, []);

  const savedEvents = filterSaved(allEvents);
  const homePath = cruisePort
    ? cruisePath(locale, cruisePort, allAboardMinutes)
    : homePathWithArea(locale, selectedCity, true);

  const setCruisePortUrl = useCallback(
    (port: CruisePortSlug) => {
      const calls = typicalCruiseCallsForPort(port);
      const keepsShipTime = calls.some(
        (call) => call.allAboardMinutes === allAboardMinutes,
      );
      const minutes = keepsShipTime
        ? allAboardMinutes
        : defaultAllAboardForPort(port);
      setAllAboardMinutes(minutes);
      setCruisePort(port);
      window.history.replaceState(
        window.history.state ?? null,
        "",
        cruisePath(locale, port, minutes),
      );
    },
    [locale, allAboardMinutes],
  );

  const enterCruise = useCallback(
    (port: CruisePortSlug) => {
      // No ships at either pier — do not open a fake shore day / countdown.
      if (!hasCruiseShipsToday()) return;
      markOnboardingSeen("city-primed");
      clearCityPrimingHold();
      setCityPrimingOpen(false);
      // Shore day has no search field, so a query typed on home must not survive.
      setSearchQuery("");
      if (cruisePort) {
        // Already on a shore day — keep the guest’s all-aboard when swapping ports.
        setCruisePortUrl(port);
        return;
      }
      const minutes = defaultAllAboardForPort(port);
      setAllAboardMinutes(minutes);
      setCruisePort(port);
      window.history.replaceState(
        window.history.state ?? null,
        "",
        cruisePath(locale, port, minutes),
      );
    },
    [cruisePort, locale, setCruisePortUrl],
  );

  const setCruiseAllAboard = useCallback(
    (minutes: number) => {
      setAllAboardMinutes(minutes);
      if (!cruisePort) return;
      window.history.replaceState(
        window.history.state ?? null,
        "",
        cruisePath(locale, cruisePort, minutes),
      );
    },
    [locale, cruisePort],
  );

  /** Live catalog for rails / city chips — past one-offs stay in allEvents for search. */
  // Search hydrates past rows into allEvents; keep the same array when the live
  // set is unchanged so the heavy rail layout does not rebuild mid-typing.
  const liveEventsRef = useRef<Event[]>([]);
  const liveEvents = useMemo(() => {
    const next = allEvents.filter((event) => isLiveCatalogEvent(event, now));
    const prev = liveEventsRef.current;
    if (
      prev.length === next.length &&
      prev.every((event, i) => event === next[i])
    ) {
      return prev;
    }
    liveEventsRef.current = next;
    return next;
  }, [allEvents, now]);

  /** Zone pick scopes home highlights; null = whole North Coast. */
  const scopedEvents = useMemo(() => {
    const city = cruisePort ? "puerto-plata" : selectedCity;
    if (!city) return liveEvents;
    return liveEvents.filter((event) => eventMatchesCity(event, city));
  }, [liveEvents, selectedCity, cruisePort]);

  const cityCounts = useMemo(
    () => (liveEvents.length > 0 ? countEventsByCity(liveEvents) : null),
    [liveEvents],
  );

  const discoverLayout = useMemo(
    () => getHomeDiscoverLayout(scopedEvents),
    [scopedEvents],
  );
  const homeAlerts = useMemo(
    () =>
      getHomeAlerts({
        locale,
        dict,
        venues,
        citySlug: cruisePort ? "puerto-plata" : selectedCity,
      }),
    [locale, dict, venues, selectedCity],
  );
  const onboardingCopy = getOnboardingCopy(locale);
  const savedExample =
    discoverLayout.heroEvent ?? discoverLayout.todayEvents[0] ?? scopedEvents[0];

  // Specials → Discover All Events (All chip). Today → same listing on Today.
  // Weekend stays on the indexable when hub.
  const seeAllDiscoverHref = allEventsPath(locale, selectedCity, "all");
  const seeAllTodayHref = allEventsPath(locale, selectedCity, "today");
  const seeAllSpecialsHref = seeAllDiscoverHref;
  const seeAllWeekendHref = selectedCity
    ? `/${locale}/city/${selectedCity}/when/weekend`
    : `/${locale}/when/weekend`;

  // Warm primary home destinations after first paint so the next tap swaps
  // immediately (with loading.tsx, prefetch only downloads lightweight shells).
  useEffect(() => {
    return warmRoutesIdle(
      router,
      [
        seeAllDiscoverHref,
        seeAllTodayHref,
        seeAllWeekendHref,
        `/${locale}/map`,
        `/${locale}/venues`,
      ],
      5,
    );
  }, [locale, router, seeAllDiscoverHref, seeAllTodayHref, seeAllWeekendHref]);

  const heroPlaceName = (() => {
    if (cruisePort) {
      return cruisePort === "taino-bay"
        ? dict.cruise.tainoBay
        : dict.cruise.amberCove;
    }
    if (selectedCity) {
      const city = getCityMeta(selectedCity);
      return city ? getCityName(city, locale) : dict.hero.nearYou;
    }
    return dict.cities.regionName;
  })();
  const heroTagline = cruisePort
    ? cruisePort === "taino-bay"
      ? cruiseSailed
        ? dict.cruise.tainoBaySailedTagline
        : dict.cruise.tainoBayTagline
      : cruiseSailed
        ? dict.cruise.amberCoveSailedTagline
        : dict.cruise.amberCoveTagline
    : getHomeHeroTagline(locale, selectedCity, dict.hero.regionTagline);
  const heroImageSrc = cruisePort
    ? CRUISE_PORTS[cruisePort].imageSrc
    : null;
  const discoverHeading = (() => {
    const isRegion = heroPlaceName === dict.cities.regionName;
    const prefix = isRegion ? dict.hero.events : dict.cities.eventsIn;
    return `${prefix} ${heroPlaceName}`.replace(/\s+/g, " ").trim();
  })();

  const shipsToday = hasCruiseShipsToday(now);
  const areaPickerProps = {
    locale,
    dict,
    currentSlug: cruisePort ? null : selectedCity,
    cruisePort,
    onSelect: setArea,
    counts: cityCounts,
  } as const;

  // Both ports are Puerto Plata, so back out to that area instead of bare home
  // (the header's home icon already covers a fresh start).
  const cruiseCity = getCityMeta("puerto-plata");
  const cruiseBackLabel = cruiseCity
    ? getCityName(cruiseCity, locale)
    : dict.nav.discover;

  const closeMobileSearch = useCallback(() => {
    mobileSearchRef.current?.blur();
    setMobileSearchOpen(false);
    setSearchQuery("");
  }, []);

  const toggleMobileSearch = useCallback(() => {
    if (mobileSearchOpen) {
      closeMobileSearch();
      return;
    }
    setMobileSearchOpen(true);
  }, [mobileSearchOpen, closeMobileSearch]);

  useEffect(() => {
    if (searchQuery.trim().length > 0) setMobileSearchOpen(true);
  }, [searchQuery]);

  useEffect(() => {
    const term = deferredSearchQuery.trim();
    if (term.length < 2) return;
    const timer = window.setTimeout(() => {
      if (lastSearchTracked.current === term) return;
      lastSearchTracked.current = term;
      trackEvent("search", { search_term: term });
    }, 700);
    return () => window.clearTimeout(timer);
  }, [deferredSearchQuery]);

  useEffect(() => {
    if (!mobileSearchOpen) return;
    if (window.matchMedia(LG_MEDIA_QUERY).matches) return;
    const frame = window.requestAnimationFrame(() => {
      mobileSearchRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [mobileSearchOpen]);

  useEffect(() => {
    if (!mobileSearchOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMobileSearch();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileSearchOpen, closeMobileSearch]);

  function handleTabChange(newTab: AppTab) {
    if (newTab === "submit") {
      setSubmitOpen(true);
      return;
    }
    setTab(newTab);
    if (newTab === "discover") {
      closeMobileSearch();
    }
  }

  // SearchBar keeps a local draft; catalog work follows the deferred query so
  // keystrokes stay ahead of filtering. Discover rails stay mounted (hidden)
  // so search mode does not destroy/recreate the home image rails.
  const activeSearchQuery = deferredSearchQuery.trim();
  const isSearching = activeSearchQuery.length > 0;
  const listSearchQuery = activeSearchQuery;
  const searchEventHitCount = useMemo(() => {
    if (!activeSearchQuery) return 0;
    return searchEvents(allEvents, activeSearchQuery).length;
  }, [allEvents, activeSearchQuery]);
  const searchVenueHits = useMemo(() => {
    if (!activeSearchQuery) return [];
    return pickSearchVenueHits(
      venues,
      activeSearchQuery,
      searchEventHitCount,
    );
  }, [venues, activeSearchQuery, searchEventHitCount]);

  return (
    <>
      <main id="main-content" className="relative bg-background dark:bg-transparent pb-6">
        <div className={PAGE_SHELL_CLASS}>
          {cruisePort ? (
            // Shore day is a scoped inner page: home + back, no logo.
            // Exit client-side (same as city chips) — Link remount was slow/stuck.
            <StickyListHeader
              locale={locale}
              dict={dict}
              onBack={() => leaveCruise("puerto-plata", true)}
              onHome={() => leaveCruise(null, false)}
              backLabel={cruiseBackLabel}
              variant="compact"
              flushBottom
            />
          ) : (
            <StickyPageChrome>
              <AppHeader
                locale={locale}
                dict={dict}
                onLogoClick={() => {
                  setTab("discover");
                  closeMobileSearch();
                  setHomeTimeRange("all");
                  setLocalArea(null);
                  setCruisePort(null);
                  const bareHome = `/${locale}`;
                  window.history.replaceState(
                    window.history.state ?? null,
                    "",
                    bareHome,
                  );
                  setCityQuery(null);
                  if (cityQuery) {
                    router.replace(bareHome, { scroll: false });
                  }
                }}
                search={
                  tab === "discover" ? (
                    <SearchBar
                      value={searchQuery}
                      onChange={updateSearchQuery}
                      dict={dict}
                    />
                  ) : undefined
                }
                searchToggle={
                  tab === "discover"
                    ? {
                        open: mobileSearchOpen,
                        onToggle: toggleMobileSearch,
                        controlsId: mobileSearchPanelId,
                      }
                    : undefined
                }
              />
              {tab === "discover" ? (
                <div
                  id={mobileSearchPanelId}
                  className={`grid lg:hidden motion-reduce:transition-none ${
                    mobileSearchOpen
                      ? "grid-rows-[1fr]"
                      : "grid-rows-[0fr]"
                  } transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]`}
                  aria-hidden={!mobileSearchOpen}
                  {...(!mobileSearchOpen ? { inert: true } : {})}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div
                      className={`pb-3 pt-0.5 ${
                        mobileSearchOpen
                          ? "translate-y-0"
                          : "-translate-y-2"
                      } transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none`}
                    >
                      <SearchBar
                        ref={mobileSearchRef}
                        value={searchQuery}
                        onChange={updateSearchQuery}
                        dict={dict}
                      />
                    </div>
                  </div>
                </div>
              ) : null}
            </StickyPageChrome>
          )}

          {tab === "discover" && (
            <>
              {cruisePort ? null : !cityPrimingOpen ? (
                <InstallBanner dict={dict} />
              ) : null}
              {cruisePort ? null : (
                <>
                  <div className="sr-only">
                    <h1>{discoverHeading}</h1>
                    {heroTagline ? <p>{heroTagline}</p> : null}
                  </div>
                  {/* Search: keep the area select sticky while results scroll. */}
                  {isSearching ? (
                    <StickyListFilters>
                      <div className="w-full text-[1.5rem] font-extrabold leading-none sm:w-auto">
                        <CityLocationPicker
                          variant="hero"
                          photoOverlay={false}
                          {...areaPickerProps}
                        />
                      </div>
                    </StickyListFilters>
                  ) : null}
                </>
              )}
              {cruisePort ? (
                <CruiseDiscover
                  locale={locale}
                  dict={dict}
                  port={cruisePort}
                  allAboardMinutes={allAboardMinutes}
                  events={allEvents}
                  venues={venues}
                  alerts={homeAlerts}
                  returnTo={homePath}
                  onPortChange={setCruisePortUrl}
                  onAllAboardChange={setCruiseAllAboard}
                >
                  {({ controls, feed }) => (
                    <div className="flex flex-col gap-6">
                      <section
                        className={`relative isolate mb-0 min-h-[18rem] overflow-hidden sm:rounded-2xl ${PAGE_GUTTER_BLEED_CLASS} pb-5 pt-1 sm:min-h-[22rem] sm:pb-6`}
                      >
                        <div className="absolute inset-0">
                          {heroImageSrc ? (
                            <EventImage
                              key={heroImageSrc}
                              src={heroImageSrc}
                              alt=""
                              priority
                              sizes="100vw"
                              className="object-cover object-[center_40%]"
                            />
                          ) : (
                            <div
                              className="absolute inset-0 bg-gradient-to-br from-orange-500 via-rose-500 to-fuchsia-600"
                              aria-hidden
                            />
                          )}
                          <div
                            className="absolute inset-0 bg-gradient-to-t from-neutral-950/55 via-neutral-950/32 to-neutral-950/18 dark:from-black/58 dark:via-black/36 dark:to-black/22"
                            aria-hidden
                          />
                        </div>
                        <div className="relative z-10">
                          <PhotoHero
                            key={cruisePort}
                            dict={dict}
                            locale={locale}
                            featuredEvent={null}
                            placeName={heroPlaceName}
                            citySlug={null}
                            tagline={heroTagline}
                            imageSrc={heroImageSrc}
                            bare
                            locationPicker={
                              <CityLocationPicker
                                variant="hero"
                                {...areaPickerProps}
                              />
                            }
                          />
                          {controls}
                        </div>
                      </section>
                      {feed}
                    </div>
                  )}
                </CruiseDiscover>
              ) : null}
              {!cruisePort ? (
                <div
                  className={isSearching ? "hidden" : undefined}
                  aria-hidden={isSearching || undefined}
                  {...(isSearching ? { inert: true } : {})}
                >
                  <StickyListFilters flushBottom>
                    <div className="flex w-full items-center gap-2 pt-1 pb-2 text-[1.5rem] font-extrabold leading-none">
                      <div className="min-w-0 flex-1 sm:flex-initial">
                        <CityLocationPicker
                          variant="hero"
                          photoOverlay={false}
                          {...areaPickerProps}
                        />
                      </div>
                      {shipsToday ? (
                        <CruiseShipEntry
                          variant="inline"
                          dict={dict}
                          locale={locale}
                          onSelectPort={enterCruise}
                        />
                      ) : null}
                    </div>
                    <TimeFilter
                      value={homeTimeRange}
                      onChange={(range) => {
                        setHomeTimeRange(range);
                        window.scrollTo({
                          top: 0,
                          behavior: scrollBehaviorPreference(),
                        });
                      }}
                      dict={dict}
                      sticky={false}
                    />
                  </StickyListFilters>

                  {homeTimeRange !== "all" ? (
                    <FilteredEventList
                      events={scopedEvents}
                      loading={!eventsReady}
                      dict={dict}
                      locale={locale}
                      emptyMessage={dict.search.nothingHere}
                      returnTo={homePath}
                      fixedTimeRange={homeTimeRange}
                      hideTimeFilter
                      hidePriceFilter
                      view="cards"
                      areaLabel={
                        selectedCity
                          ? heroPlaceName
                          : dict.cities.regionName
                      }
                      onAddEvent={() => setSubmitOpen(true)}
                    />
                  ) : (
                    <div className="pt-5">
                  <TodayHighlights
                    events={discoverLayout.cruiseShipEvents}
                    locale={locale}
                    dict={dict}
                    prefiltered
                    title={dict.events.shipsInToday}
                    hideSeeAll
                    limit={null}
                    returnTo={homePath}
                  />

                  <TodayHighlights
                    events={discoverLayout.specialEvents}
                    locale={locale}
                    dict={dict}
                    prefiltered
                    title={dict.events.todaysSpecials}
                    limit={HOME_SPECIALS_LIMIT}
                    seeAllHref={seeAllSpecialsHref}
                    seeAllLabel={dict.events.seeAllSpecials}
                    listTimeRange="all"
                    returnTo={homePath}
                    featurePromo
                    storyCards
                    onAddEvent={() => setSubmitOpen(true)}
                  />

                  <TodayHighlights
                    events={discoverLayout.todayEvents}
                    locale={locale}
                    dict={dict}
                    prefiltered
                    excludeEventIds={discoverLayout.heroExcludeIds}
                    seeAllHref={seeAllTodayHref}
                    returnTo={homePath}
                    alerts={homeAlerts}
                  />

                  {/* After today: vibe browse without crowding specials/today. */}
                  <div className="mb-6">
                    <CategoryGrid
                      locale={locale}
                      dict={dict}
                      citySlug={selectedCity}
                      events={eventsReady ? scopedEvents : undefined}
                    />
                  </div>

                  <TodayHighlights
                    events={discoverLayout.halloweenEvents}
                    locale={locale}
                    dict={dict}
                    prefiltered
                    title={dict.events.halloween}
                    limit={HOME_HALLOWEEN_LIMIT}
                    seeAllHref={categoryPath(
                      locale,
                      "halloween",
                      selectedCity,
                    )}
                    seeAllLabel={dict.events.seeAllHalloween}
                    listTimeRange="all"
                    showDate
                    mobilePairSlides
                    denseDesktop
                    hangingSpiders
                    onAddEvent={() => setSubmitOpen(true)}
                    returnTo={homePath}
                  />

                  <TodayHighlights
                    events={discoverLayout.christmasEvents}
                    locale={locale}
                    dict={dict}
                    prefiltered
                    title={dict.events.christmas}
                    limit={HOME_CHRISTMAS_LIMIT}
                    seeAllHref={categoryPath(
                      locale,
                      "christmas",
                      selectedCity,
                    )}
                    seeAllLabel={dict.events.seeAllChristmas}
                    listTimeRange="all"
                    showDate
                    mobilePairSlides
                    denseDesktop
                    hangingChristmas
                    onAddEvent={() => setSubmitOpen(true)}
                    returnTo={homePath}
                  />

                  <TodayHighlights
                    events={discoverLayout.isabelaFoodFestEvents}
                    locale={locale}
                    dict={dict}
                    prefiltered
                    title={dict.events.isabelaFoodFest}
                    limit={null}
                    hideSeeAll
                    listTimeRange="all"
                    showDate
                    mobilePairSlides
                    denseDesktop
                    scrollAll
                    returnTo={homePath}
                  />

                  <TodayHighlights
                    events={discoverLayout.groundZeroMusicaEvents}
                    locale={locale}
                    dict={dict}
                    prefiltered
                    title={dict.events.groundZeroMusica}
                    limit={null}
                    hideSeeAll
                    listTimeRange="all"
                    showDate
                    mobilePairSlides
                    denseDesktop
                    scrollAll
                    returnTo={homePath}
                  />

                  <TodayHighlights
                    events={discoverLayout.weekendEvents}
                    locale={locale}
                    dict={dict}
                    prefiltered
                    title={dict.events.thisWeekend}
                    limit={HOME_WEEKEND_LIMIT}
                    seeAllHref={seeAllWeekendHref}
                    seeAllLabel={dict.events.seeAllWeekend}
                    listTimeRange="weekend"
                    showDate
                    mobilePairSlides
                    denseDesktop
                    onAddEvent={() => setSubmitOpen(true)}
                    returnTo={homePath}
                  />

                  <RestaurantWeekPromo
                    locale={locale}
                    dict={dict}
                    returnTo={homePath}
                  />

                  <TodayHighlights
                    events={discoverLayout.comingUpEvents}
                    locale={locale}
                    dict={dict}
                    prefiltered
                    title={dict.events.comingUp}
                    hideSeeAll
                    listTimeRange="all"
                    showDate
                    returnTo={homePath}
                  />

                  <TodayHighlights
                    events={discoverLayout.newEvents}
                    locale={locale}
                    dict={dict}
                    prefiltered
                    title={dict.events.recentlyAdded}
                    seeAllHref={
                      selectedCity
                        ? `/${locale}/city/${selectedCity}`
                        : `/${locale}/events`
                    }
                    seeAllLabel={dict.events.moreEvents}
                    listTimeRange="all"
                    showDate
                    mobilePairSlides
                    denseDesktop
                    onAddEvent={() => setSubmitOpen(true)}
                    returnTo={homePath}
                  />

                  <VenueAudienceCards
                    locale={locale}
                    dict={dict}
                    initialVenues={venues}
                    citySlug={selectedCity}
                    engagementScores={venueEngagementScores}
                  />

                  <NewsletterSignup locale={locale} dict={dict} />
                    </div>
                  )}
                </div>
              ) : null}
            </>
          )}

          {tab === "saved" && (
            <div className="pt-4">
                <button
                  type="button"
                  aria-label={fillTemplate(dict.browse.backTo, {
                    title: dict.nav.discover,
                  })}
                  onClick={() => handleTabChange("discover")}
                  className={stickyBackControlClassName}
                >
                  <ArrowLeft className="h-[1.125rem] w-[1.125rem] shrink-0" aria-hidden />
                  <span className="min-w-0 truncate">{dict.nav.discover}</span>
                </button>
              <h2 className="mt-1 mb-6 text-title font-extrabold text-neutral-900 dark:text-neutral-100">
                {dict.saved.title}
              </h2>
              {!savedReady || !eventsReady ? (
                <div className="py-16 text-center text-sm font-medium text-neutral-400 dark:text-neutral-500">
                  …
                </div>
              ) : savedEvents.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="font-bold text-neutral-700 dark:text-neutral-200">
                    {onboardingCopy.saved.exampleTitle}
                  </p>
                  <p className="mx-auto mt-1 max-w-sm text-copy text-neutral-500 dark:text-neutral-400">
                    {onboardingCopy.saved.exampleBody}
                  </p>
                  {savedExample ? (
                    <div className="mx-auto mt-6 max-w-lg text-left">
                      <EventCard
                        event={savedExample}
                        dict={dict}
                        locale={locale}
                        returnTo={homePath}
                        view="list"
                      />
                    </div>
                  ) : null}
                </div>
              ) : (
                <div className="space-y-3.5">
                  {savedEvents.map((event) => (
                    <EventCard
                      key={event.id}
                      event={event}
                      dict={dict}
                      locale={locale}
                      returnTo={homePath}
                      view="list"
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Keep catalog mounted across tabs so Saved can resolve before Discover remounts. */}
          <EventList
            locale={locale}
            dict={dict}
            searchQuery={listSearchQuery}
            searchVenueHits={isSearching ? searchVenueHits : undefined}
            onEventsLoaded={handleEventsLoaded}
            refreshKey={refreshKey}
            onAddEvent={() => setSubmitOpen(true)}
            returnTo={homePath}
            limit={HOME_SEARCH_LIMIT}
            silent={tab !== "discover" || !isSearching}
            initialEvents={initialEvents}
            hydrateFullCatalog={hydrateFullCatalog}
            hydratePastCatalog={isSearching || tab === "saved"}
            pastHorizonDays={HOME_SEARCH_PAST_DAYS}
          />
        </div>
      </main>

      <BottomNav
        active={tab === "submit" && submitOpen ? "submit" : tab}
        onChange={handleTabChange}
        dict={dict}
        savedCount={savedEvents.length}
        locale={locale}
      />

      <SubmitEventSheet
        open={submitOpen}
        onClose={() => {
          setSubmitOpen(false);
          if (tab === "submit") setTab("discover");
        }}
        dict={dict}
        locale={locale}
        onSubmitted={handleSubmitted}
      />
      <CityPrimingSheet
        locale={locale}
        dict={dict}
        open={cityPrimingOpen && !cruisePort}
        counts={cityCounts}
        onChoose={(city) => {
          markOnboardingSeen("city-primed");
          clearCityPrimingHold();
          setCityPrimingOpen(false);
          setArea(city);
        }}
        onChooseCruise={enterCruise}
        onDismiss={() => {
          markOnboardingSeen("city-primed");
          clearCityPrimingHold();
          setCityPrimingOpen(false);
        }}
      />
    </>
  );
}
