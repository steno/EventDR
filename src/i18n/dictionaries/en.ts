import type { AgeHint, EventCategory } from "@/lib/types";
import type { TimeRange } from "@/lib/filters";

export type AppTab = "discover" | "saved" | "submit";

export type Dictionary = {
  meta: {
    title: string;
    description: string;
  };
  seo: {
    siteName: string;
    categoryTitle: string;
    categoryDescription: string;
    venueTitle: string;
    venueDescription: string;
    notFoundTitle: string;
    notFoundDescription: string;
  };
  region: {
    name: string;
    country: string;
    tagline: string;
    northCoast: string;
  };
  hero: {
    events: string;
    /** Default place name in the H1 before a city is chosen. */
    nearYou: string;
    /** EN-style trailing word after the city (“region”); empty in es/fr. */
    regionSuffix: string;
    /** Home hero H2 when North Coast (all areas) is selected. */
    regionTagline: string;
    cta: string;
    /** Eyebrow for a temporary special / featured event in city heroes. */
    featured: string;
  };
  categories: Record<EventCategory, string>;
  /** Singular category words for “Looking for {category} events in”. */
  categoriesSingular: Record<EventCategory, string>;
  browse: {
    title: string;
    subtitle: string;
    clear: string;
    ariaLabel: string;
    /** Accessible name for back controls with an arrow (`Back to {title}`). */
    backTo: string;
    eventsIn: string;
    eventsInPlace: string;
    /** Region listing H1 — matches home “Events on the {place}”. */
    eventsOnRegion: string;
    noEvents: string;
    allCategories: string;
    allCategoriesIntro: string;
    /** Pill that clears category scope and shows every event in the area. */
    allEvents: string;
    /** Tiny mobile hint above the horizontal category scroller. */
    scrollHint: string;
  };
  events: {
    loading: string;
    trending: string;
    filtered: string;
    sourceLive: string;
    sourceCache: string;
    sourceFallback: string;
    sourceDatabase: string;
    refresh: string;
    empty: string;
    emptyHint: string;
    errorTitle: string;
    errorHint: string;
    retry: string;
    hiddenGems: string;
    mostPopular: string;
    moreEvents: string;
    /** Desktop All calendar — previous event in a day column slider. */
    browseDayPrev: string;
    /** Desktop All calendar — next event in a day column slider. */
    browseDayNext: string;
    /** Desktop All day card — overflow link that slides the next page in. */
    moreThatDay: string;
    /** Desktop All day card — overflow link aria. */
    moreThatDayAria: string;
    /** Load-more on a category list. Use `{category}`. */
    moreCategory: string;
    /** Short-list CTA headline inviting submissions. */
    yourEventHereTitle: string;
    /** Short-list CTA subline. Use `{category}` when scoped. */
    yourEventHere: string;
    /** Short-list CTA subline when browsing all events (no category scope). */
    yourEventHereGeneric: string;
    /** Venue schedule CTA — `{venue}` is the place name. */
    yourEventHereAtVenue: string;
    /**
     * Home Today's specials gap-fill: paid featured placement (not free submit).
     */
    featureSpecialTitle: string;
    featureSpecialLabel: string;
    featureSpecialEyebrow: string;
    featureSpecialModalTitle: string;
    featureSpecialModalBody: string;
    featureSpecialModalCta: string;
    /** Prefill for WhatsApp featured-placement inquiry. */
    featureSpecialWhatsAppMessage: string;
    hot: string;
    nearMe: string;
    nearMeOn: string;
    sortedUpcoming: string;
    /** All-tab section after dated nights — weekly / daily series. */
    weeklyAndDaily: string;
    ourPicks: string;
    happeningToday: string;
    seeAllToday: string;
    /** Home “Today’s specials” see-all when more than the visible row. */
    seeAllSpecials: string;
    /** Home section: dated one-offs that start today (hidden when empty). */
    todaysSpecials: string;
    /** Home rail: cruise ships in port today. */
    shipsInToday: string;
    /** Desktop specials rail — previous / next when more than 3 cards. */
    scrollSpecialsPrev: string;
    scrollSpecialsNext: string;
    /** Mobile home rail — tap the trailing chevron for the next snap. */
    scrollRailNext: string;
    /** Home seasonal Halloween rail (under Happening today while live). */
    halloween: string;
    /** Home Halloween see-all when more than the visible slides. */
    seeAllHalloween: string;
    /** Home seasonal Christmas rail (under Happening today while live). */
    christmas: string;
    /** Home Christmas see-all when more than the visible slides. */
    seeAllChristmas: string;
    /** Home Isabela Food Fest rail (Dec 1–20 while the weekend bill is live). */
    isabelaFoodFest: string;
    /**
     * Home Ground Zero Música Sobre Ruedas rail (Dec 15–20 while the
     * project wall is live).
     */
    groundZeroMusica: string;
    /** Home section: Fri–Sun highlights after Happening today. */
    thisWeekend: string;
    /** Home “This weekend” see-all when more than the visible slides. */
    seeAllWeekend: string;
    /** Home section: trending / recently added listings. */
    recentlyAdded: string;
    /** Home section: future one-offs / concerts ahead. */
    comingUp: string;
    /** Time-boxed Restaurant Week home promo (logo wall). */
    restaurantWeek: {
      eyebrow: string;
      title: string;
      dates: string;
      priceLine: string;
      cta: string;
      filterLabel: string;
      emptyArea: string;
      openVenue: string;
      openEvent: string;
      /** Mobile teaser — `{count}` is how many logos are still hidden. */
      showMore: string;
      showLess: string;
    };
    viewAllEvents: string;
    /** Accessibility label for the cards/list layout control. */
    viewMode: string;
    viewList: string;
    viewCards: string;
    happeningNow: string;
    eventStarted: string;
    startsSoon: string;
    endsSoon: string;
    closedForToday: string;
    eventEnded: string;
    temporarilyClosed: string;
    permanentlyClosed: string;
    soldOut: string;
    allDay: string;
    viewDetails: string;
    moreToday: string;
    nearMeDenied: string;
    nearMePrompt: string;
    nearMeLoading: string;
    nearMeBlocked: string;
    nearMeLowAccuracy: string;
    distanceAway: string;
    recurrence: {
      daily: string;
      weekdays: string;
      weekends: string;
      every: string;
      closedOn: string;
      separator: string;
    };
    format: {
      physical: string;
      digital: string;
      hybrid: string;
    };
  };
  search: {
    placeholder: string;
    /** Header icon — opens the mobile search field. */
    open: string;
    /** Header icon — closes the mobile search field. */
    close: string;
    noResults: string;
    noResultsHint: string;
    /** Empty list with no category/area/day context. */
    nothingHere: string;
    /** Empty list for a day tab only — `{when}` from emptyWhen. */
    nothingHereWhen: string;
    /** Empty list with area only. */
    nothingInArea: string;
    /** Empty list with area + day. */
    nothingInAreaWhen: string;
    /** Empty list with category only. */
    noCategory: string;
    /** Empty list with category + day. */
    noCategoryWhen: string;
    /** Empty list with category + area. */
    noCategoryInArea: string;
    /** Empty list with category + area + day — e.g. “No Performances in Cabarete today?” */
    noCategoryInAreaWhen: string;
    /** Lowercase day phrases plugged into empty titles. */
    emptyWhen: {
      today: string;
      tomorrow: string;
      week: string;
      weekend: string;
    };
    /** Home date dropdown when the range is All. */
    anyDate: string;
    /** Heading above alternate day suggestion cards. */
    tryTheseDays: string;
    activeTitle: string;
    places: string;
    /** In-place search load-more. Use `{count}` for remaining hits. */
    showMore: string;
  };
  time: Record<TimeRange, string>;
  nav: {
    discover: string;
    saved: string;
    submit: string;
    /** Accessible name for the inner-page home control. */
    home: string;
    /** Bottom-nav / header link to the pitched events map. */
    map: string;
    /** Header overflow for language and theme. */
    prefs: string;
  };
  detail: {
    directions: string;
    calendar: string;
    calendarVia: string;
    calendarGoogle: string;
    calendarApple: string;
    calendarOutlook: string;
    calendarDownload: string;
    /** Short label under the event-detail action icon. */
    actionCalendar: string;
    share: string;
    /** Short label under the event-detail action icon. */
    actionShare: string;
    save: string;
    saved: string;
    /** Short label under the event-detail action icon. */
    actionSave: string;
    /** Public Save count on event detail — `{count}` is anonymous devices. */
    interestedCount: string;
    remind: string;
    /** Short label under the event-detail action icon. */
    actionRemind: string;
    remindOn: string;
    remindVia: string;
    remindDayBefore: string;
    remindDayBeforeHint: string;
    remindMorningOf: string;
    remindMorningOfHint: string;
    remindTwoHours: string;
    remindTwoHoursHint: string;
    remindRecommended: string;
    remindCancel: string;
    remindSet: string;
    remindTooLate: string;
    remindNeedPermission: string;
    remindNeedHomeScreen: string;
    remindUnsupported: string;
    remindFailed: string;
    community: string;
    viewVenue: string;
    /** Mobile: open event image in full-bleed story viewer. */
    enlargeImage: string;
    viewEvent: string;
    /** Past one-off: send the visitor to today’s list. */
    endedNext: string;
    buyTickets: string;
    /** Open official program / schedule flyer in lightbox. */
    saveProgram: string;
    freeAdmission: string;
    paidAdmission: string;
    paidAdmissionUnknown: string;
    admissionVaries: string;
    /** Sparse age policy chip when the source states it. */
    ageHint: Record<AgeHint, string>;
    call: string;
    close: string;
    shared: string;
    copied: string;
    lineup: string;
    /** Multi-venue participants (restaurants, hotels, etc.). */
    participants: string;
    participantsDirectory: string;
    /** Same-day walkable events near this one. */
    alsoNearbyTonight: string;
    alsoNearbyToday: string;
    alsoNearby: string;
    alsoOnThisStrip: string;
    /** Source closed/ended — neighbors that may still be open. */
    stillOpenNearby: string;
    parkOnceWalk: string;
    walkMinutes: string;
    driveMinutes: string;
    sameStrip: string;
    sameVenue: string;
    /** Recurring sibling events at this venue. */
    otherNights: string;
    otherNightsAt: string;
    walkableStrip: string;
    pocketPlaceMeta: string;
    opinion: {
      heading: string;
      speaker: string;
      basedOn: string;
      sourceJoin: string;
      priceLabel: string;
      priceSep: string;
      priceFeel: Record<string, string>;
    };
    shareVia: string;
    shareMore: string;
    shareWhatsapp: string;
    shareFacebook: string;
    shareInstagram: string;
    shareX: string;
    shareTelegram: string;
    shareEmail: string;
    shareCopyLink: string;
    linkCopied: string;
    facebookCopied: string;
    facebookCopyFailed: string;
    instagramShared: string;
    instagramCopied: string;
    instagramCopiedInsecure: string;
    instagramCopyFailed: string;
  };
  submit: {
    title: string;
    subtitle: string;
    eventTitle: string;
    description: string;
    date: string;
    time: string;
    location: string;
    venue: string;
    category: string;
    format: string;
    recurrence: string;
    recurrenceNone: string;
    recurrenceWeekly: string;
    recurrenceDays: string;
    image: string;
    imageHint: string;
    admission: string;
    admissionUnspecified: string;
    admissionFree: string;
    admissionPaid: string;
    admissionTickets: string;
    admissionPrice: string;
    admissionPriceHint: string;
    admissionTicketUrl: string;
    button: string;
    createEvent: string;
    success: string;
    pendingSuccess: string;
    imageUploadSkipped: string;
    error: string;
    optional: string;
    validationTitle: string;
    validationDescription: string;
    validationDate: string;
    validationLocation: string;
    validationImage: string;
    validationAdmission: string;
  };
  saved: {
    title: string;
    empty: string;
    emptyHint: string;
  };
  install: {
    title: string;
    subtitle: string;
    button: string;
    menuLabel: string;
    dismiss: string;
    modalTitle: string;
    brandLine: string;
    promptBody: string;
    downloadButton: string;
    preparing: string;
    secureBadge: string;
    manualTitle: string;
    iosTitle: string;
    iosSubtitle: string;
    iosStep1: string;
    iosStep2: string;
    iosStep3: string;
    androidTitle: string;
    androidStep1: string;
    androidStep2: string;
    done: string;
  };
  footer: {
    tagline: string;
    blurb: string;
    builtWith: string;
    partners: string;
    cruise: string;
    venues: string;
    /** Pitched North Coast events map. */
    map: string;
    support: string;
    sponsors: string;
    follow: string;
    legal: string;
    privacy: string;
    dataDisclaimer: string;
    dataSources: string;
    dataDeletion: string;
    navPlaces: string;
    navWhen: string;
    navMore: string;
  };
  /** `/[locale]/map` — pitched 3D map with event pins. */
  map: {
    title: string;
    subtitle: string;
    pinCount: string;
    empty: string;
    pinSheetLabel: string;
    eventHere: string;
    eventsHere: string;
    /** Pin card — closest pin to the west. */
    prevPin: string;
    /** Pin card — closest pin to the east. */
    nextPin: string;
    openCruise: string;
    /** Tiny header caption under the map icon until first visit. */
    newBadge: string;
    /** One-time coach chip on first /map visit (area picker + tap a pin). */
    pinsCoach: string;
    /** Dismiss the map pins coach chip. */
    pinsCoachDismiss: string;
    /** Sheet when `?venue=` opens a place with no upcoming event pins. */
    venuePinSheetLabel: string;
    venueNoEvents: string;
    openVenue: string;
    /** Sheet when a ready-made cruise loop pin is open. */
    loopPinSheetLabel: string;
    /** Eyebrow under the loop title — “Cruise loop · N stops”. */
    loopHere: string;
    openLoop: string;
    /** Media-card CTA on the pin sheet (expands / continues from the photo). */
    readMore: string;
    /** Aria label for the map Today / Weekend / All control. */
    whenFilter: string;
    /** Short when-filter chip labels (map chrome). */
    when: {
      today: string;
      weekend: string;
      all: string;
    };
    metaTitle: string;
    metaDescription: string;
  };
  alerts: {
    title: string;
    closure: string;
    temporary: string;
    repair: string;
    coming: string;
    watch: string;
    closedNotice: string;
    /** `{date}` = localized calendar day */
    reopensOn: string;
    /** `{date}` = year, e.g. 2028 */
    reopensAround: string;
  };
  holidayHours: {
    eyebrow: string;
    dismiss: string;
    banner: string;
  };
  cruise: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    shipPill: string;
    planThisShip: string;
    ashoreToday: string;
    choosePort: string;
    noShipsAtPort: string;
    shipsAtOtherPort: string;
    switchToPort: string;
    otherAboard: string;
    cardTimeDifferent: string;
    backBy: string;
    returnBy: string;
    shipsDockMorning: string;
    portLabel: string;
    tainoBay: string;
    amberCove: string;
    tainoBayHint: string;
    amberCoveHint: string;
    /** Home hero H2 after a cruise port is chosen. */
    tainoBayTagline: string;
    amberCoveTagline: string;
    /** Home hero H2 after all-aboard — ships are gone. */
    tainoBaySailedTagline: string;
    amberCoveSailedTagline: string;
    allAboard: string;
    allAboardHelp: string;
    allAboardHint: string;
    /** Quick picks from the weekly Puerto Plata call pattern. */
    allAboardTypical: string;
    leaveBy: string;
    leaveByNow: string;
    minutesLeft: string;
    pastLeave: string;
    shipsSailed: string;
    /** Panel eyebrow when past all-aboard. */
    sailedEyebrow: string;
    /** Replaces ready-made loops after ships leave. */
    sailedLoopsTitle: string;
    sailedLoopsBody: string;
    /** Too late to start a loop, but all-aboard not yet past. */
    leaveNowLoopsTitle: string;
    leaveNowLoopsBody: string;
    taxiTipTaino: string;
    taxiTipAmber: string;
    itinerariesTitle: string;
    itineraryMinutes: string;
    viewRoute: string;
    shareLoop: string;
    copyLink: string;
    linkCopied: string;
    fromTheShip: string;
    /** Loop map pin eyebrow — “Stop {n}”. */
    stopHere: string;
    backToTheShip: string;
    walkToStop: string;
    taxiToStop: string;
    walkBackToShip: string;
    taxiBackToShip: string;
    routeUnavailable: string;
    loopMetaTitle: string;
    loopMetaDescription: string;
    backToCruiseDay: string;
    stopsTitle: string;
    routeTitle: string;
    fitsTitle: string;
    moreFits: string;
    skipTitle: string;
    skipTaino: string;
    skipAmber: string;
    exit: string;
    walk: string;
    taxi: string;
    visit: string;
    tight: string;
    loopTooLate: string;
    venuesTitle: string;
    /** Venue rail title after ships leave. */
    venuesTitleSailed: string;
    loops: {
      "taino-walk": { title: string; body: string };
      "taino-culture": { title: string; body: string };
      "amber-local": { title: string; body: string };
      "amber-centro": { title: string; body: string };
    };
  };
  newsletter: {
    title: string;
    body: string;
    placeholder: string;
    button: string;
    success: string;
    error: string;
    privacy: string;
    privacyLink: string;
    unsubscribeTitle: string;
    unsubscribeBody: string;
    unsubscribeMissing: string;
    home: string;
  };
  supportNudge: {
    title: string;
    body: string;
    cta: string;
    dismiss: string;
  };
  cities: {
    browseTopCategories: string;
    /** Home picker: “Events in” before the place control. */
    eventsIn: string;
    /** City/when hub picker: “All Events in” before the place control. */
    lookingIn: string;
    /** When a category is selected: insert singular category label. */
    lookingInWithCategory: string;
    /** Region category H1 — matches home “on the” (not city “in”). */
    lookingOnRegionWithCategory: string;
    regionName: string;
    /** Accessibility label for the inline place dropdown. */
    chooseArea: string;
    /** Compact count on a city chip (e.g. “42”). */
    eventCount: string;
  };
  price: {
    free: string;
    paid: string;
    ariaLabel: string;
    showAll: string;
    /** Opens the Free entry / Tickets chip row. */
    showFilters: string;
    /** Collapses the Free entry / Tickets chip row. */
    hideFilters: string;
  };
  lang: {
    en: string;
    es: string;
    fr: string;
    switchTo: string;
  };
  theme: {
    /** Prefs-panel row label (mode toggle keeps light/dark aria). */
    label: string;
    light: string;
    dark: string;
  };
  weather: {
    ariaLabel: string;
    location: string;
    wind: string;
    precip: string;
    pressure: string;
    loading: string;
    unavailable: string;
    unitToggle: string;
    conditions: {
      clear: string;
      partlyCloudy: string;
      overcast: string;
      fog: string;
      drizzle: string;
      rain: string;
      snow: string;
      thunderstorm: string;
    };
  };
  venues: {
    title: string;
    local: string;
    visitor: string;
    localHint: string;
    /** City-scoped local favorites subtitle — `{area}` is the city name. */
    localHintIn: string;
    visitorHint: string;
    /** City-scoped visitor favorites subtitle — `{area}` is the city name. */
    visitorHintIn: string;
    /** Hub page at `/venues` — full North Coast venue directory. */
    directory: {
      title: string;
      metaTitle: string;
      metaDescription: string;
      intro: string;
      seeAll: string;
      /** Accessibility label for the A–Z jump strip. */
      letterNav: string;
      upcomingOne: string;
      upcomingMany: string;
    };
    eventsAt: string;
    upcomingTab: string;
    pastTab: string;
    pastEvents: string;
    noPastEvents: string;
    scheduleTabs: string;
    noEvents: string;
    /** Shown when the only schedule on a venue page is already over. `{dates}` is the range. */
    staleSchedule: string;
    howToGetThere: string;
    showMap: string;
    streetView: string;
    streetViewLoading: string;
    streetViewUnavailable: string;
    streetViewError: string;
    website: string;
    instagram: string;
    /** Short chip on venue pages during Restaurant Week. */
    restaurantWeekParticipant: string;
    startingFrom: string;
    startingFromPlaceholder: string;
    startingFromRequired: string;
    useMyLocation: string;
    getDirections: string;
    routeLoading: string;
    routeError: string;
    routeSummary: string;
    locationDenied: string;
    geocodeError: string;
    assessment: {
      heading: string;
      /** Event detail: same snapshot framed as venue context */
      eventHeading: string;
      speaker: string;
      basedOn: string;
      googleSource: string;
      editorialSource: string;
      sourceJoin: string;
      themeLead: string;
      themeJoin: string;
      themeAnd: string;
      crowd: Record<string, string>;
      verdicts: Record<string, string>;
      themes: Record<string, string>;
    };
  };
  push: {
    title: string;
    subtitle: string;
    enabled: string;
    enabledHint: string;
  };
  moderate: {
    title: string;
    empty: string;
    emptyPendingHint: string;
    emptyLive: string;
    emptyRejected: string;
    emptyHidden: string;
    tabPending: string;
    tabLive: string;
    tabRejected: string;
    tabHidden: string;
    approve: string;
    reject: string;
    rejectConfirm: string;
    approved: string;
    rejected: string;
    restored: string;
    unpublish: string;
    unpublishConfirm: string;
    unpublished: string;
    hide: string;
    hideConfirm: string;
    hidden: string;
    unhide: string;
    unhidden: string;
    hideIdLabel: string;
    hideIdPlaceholder: string;
    hideSubmit: string;
    deleteForever: string;
    deleteForeverConfirm: string;
    deletedForever: string;
    rejectAllPending: string;
    rejectAllConfirm: string;
    rejectAllDone: string;
    restore: string;
    preview: string;
    previewBanner: string;
    approvedOpen: string;
    viewListing: string;
    source: string;
    unauthorized: string;
    unauthorizedHint: string;
    keyRequired: string;
    keyRequiredHint: string;
    keyLabel: string;
    keyPlaceholder: string;
    keySubmit: string;
    signOut: string;
    notConfigured: string;
    notConfiguredHint: string;
    firebaseRequired: string;
    firebaseHint: string;
    refresh: string;
    viewLive: string;
    duplicateWarning: string;
    duplicateLive: string;
    duplicatePending: string;
  };
  a11y: {
    skipToContent: string;
    pullToReload: string;
    releaseToReload: string;
    reloading: string;
  };
};

export const en: Dictionary = {
  meta: {
    title: "Things to do in Puerto Plata, Sosúa & Cabarete | POP Events",
    description:
      "Discover events in Puerto Plata, Sosúa, and Cabarete — concerts, parties, kite surf, yoga, food festivals, and local happenings on the North Coast of the Dominican Republic.",
  },
  seo: {
    siteName: "POP Events",
    categoryTitle: "{category} events | POP Events",
    categoryDescription:
      "Find {category} events in Puerto Plata, Sosúa, and Cabarete on the North Coast of the Dominican Republic.",
    venueTitle: "Events at {venue} | POP Events",
    venueDescription:
      "{venue} in {city}. {description}",
    notFoundTitle: "Page not found | POP Events",
    notFoundDescription:
      "This page could not be found. Browse events in Puerto Plata, Sosúa, and Cabarete on the North Coast.",
  },
  region: {
    name: "North Coast",
    country: "Dominican Republic",
    tagline: "Puerto Plata region",
    northCoast: "North Coast of the DR",
  },
  hero: {
    events: "Events on the",
    nearYou: "Puerto Plata",
    regionSuffix: "region",
    regionTagline:
      "Live music, beach parties, and local gatherings across Puerto Plata, Sosúa, and Cabarete — your North Coast Dominican Republic event calendar.",
    cta: "Add My Events",
    featured: "Featured",
  },
  categories: {
    music: "Music",
    business: "Business",
    concert: "Concert",
    parties: "Parties",
    halloween: "Halloween",
    christmas: "Navidad",
    "food-drinks": "Food & Drinks",
    festivals: "Festivals",
    dance: "Dance",
    "health-wellness": "Health & Wellness",
    performances: "Performances",
    sports: "Sports",
    culture: "Culture",
    adventure: "Adventure",
  },
  categoriesSingular: {
    music: "Music",
    business: "Business",
    concert: "Concert",
    parties: "Party",
    halloween: "Halloween",
    christmas: "Navidad",
    "food-drinks": "Food & Drink",
    festivals: "Festival",
    dance: "Dance",
    "health-wellness": "Health & Wellness",
    performances: "Performance",
    sports: "Sports",
    culture: "Culture",
    adventure: "Adventure",
  },
  browse: {
    title: "Browse",
    subtitle: "Browse",
    clear: "Clear",
    ariaLabel: "Event categories",
    backTo: "Back to {title}",
    eventsIn: "Upcoming events",
    eventsInPlace: "Events in {place}",
    eventsOnRegion: "Events on the {place}",
    noEvents: "No events in this category yet.",
    allCategories: "Categories",
    allCategoriesIntro: "Find events by vibe — music, parties, sports, and more across the North Coast.",
    allEvents: "All Events",
    scrollHint: "Scroll",
  },
  events: {
    loading: "Finding events near you…",
    trending: "Trending near you",
    filtered: "Filtered events",
    sourceLive: "Live from the web",
    sourceCache: "Recently updated",
    sourceFallback: "Curated picks",
    sourceDatabase: "Community & venues",
    refresh: "Refresh events",
    empty: "No events found.",
    emptyHint: "Try another category or refresh.",
    errorTitle: "Unable to load events",
    errorHint:
      "There was a problem loading events. Please check your connection and try again.",
    retry: "Try Again",
    hiddenGems: "Local picks — the events you won't find on big ticket sites",
    mostPopular: "Most popular",
    moreEvents: "More events",
    browseDayPrev: "Previous event that day",
    browseDayNext: "Next event that day",
    moreThatDay: "More",
    moreThatDayAria: "Show more events that day",
    moreCategory: "More {category}",
    yourEventHereTitle: "Your event here?",
    yourEventHere: "Add your {category} event",
    yourEventHereGeneric: "Add your event",
    yourEventHereAtVenue: "Add your event at {venue}",
    featureSpecialTitle: "Your event here?",
    featureSpecialLabel: "Featured placement — learn more",
    featureSpecialEyebrow: "Featured on POP",
    featureSpecialModalTitle: "This special space could be yours",
    featureSpecialModalBody:
      "Today's specials is prime home real estate — the first thing visitors see when there's a one-off night worth spotlighting. Book a featured slot for your show, venue, or brand and land in front of North Coast locals and travelers.",
    featureSpecialModalCta: "Contact us on WhatsApp",
    featureSpecialWhatsAppMessage:
      "Hi POP Events — I'd like to feature my event in Today's specials (or another featured spot).\n\nEvent name:\nDate:\nVenue / city:\nLinks:\n\nPlease send pricing and availability. Thanks!",
    hot: "Hot",
    nearMe: "Near me",
    nearMeOn: "Sorted by distance",
    sortedUpcoming: "Live & soonest first",
    weeklyAndDaily: "Weekly & daily",
    ourPicks: "Our picks",
    happeningToday: "Today",
    seeAllToday: "More today",
    seeAllSpecials: "More specials",
    todaysSpecials: "Specials",
    shipsInToday: "Ships in today",
    scrollSpecialsPrev: "Previous specials",
    scrollSpecialsNext: "Next specials",
    scrollRailNext: "See more in this row",
    halloween: "Halloween",
    seeAllHalloween: "See all Halloween",
    christmas: "Navidad",
    seeAllChristmas: "More Navidad",
    isabelaFoodFest: "Isabela Food Fest",
    groundZeroMusica: "Música Sobre Ruedas",
    thisWeekend: "The weekend",
    seeAllWeekend: "More weekend",
    recentlyAdded: "Just added",
    comingUp: "On the horizon",
    restaurantWeek: {
      eyebrow: "Dining this week",
      title: "Restaurant Week Puerto Plata",
      dates: "Sep 21–27",
      priceLine: "2 courses RD$1,595 · 3 courses RD$1,995 (+ tax)",
      cta: "Explore the week",
      filterLabel: "Filter restaurants by area",
      emptyArea: "No participating restaurants in this area.",
      openVenue: "Open {name}",
      openEvent: "See {name} on Restaurant Week",
      showMore: "+{count} more",
      showLess: "Show less",
    },
    viewAllEvents: "View all events",
    viewMode: "Event layout",
    viewList: "List",
    viewCards: "Cards",
    happeningNow: "Happening now",
    eventStarted: "Event started",
    startsSoon: "Starts soon",
    endsSoon: "Ends soon",
    closedForToday: "Closed for the day",
    eventEnded: "Ended",
    temporarilyClosed: "Temporarily closed",
    permanentlyClosed: "Permanently closed",
    soldOut: "Sold out",
    allDay: "All day",
    viewDetails: "View details",
    moreToday: "{count} more today",
    nearMeDenied: "location off",
    nearMePrompt: "Tap Near me to sort picks by distance from you.",
    nearMeLoading: "Finding your location…",
    nearMeBlocked:
      "Location is blocked for this site. In Chrome, open the lock icon in the address bar and set Location to Allow.",
    nearMeLowAccuracy:
      "Location looks approximate (often VPN or network positioning). Turn off VPN and enable Mac Location Services for Chrome — distances may be off until GPS locks in.",
    distanceAway: "away",
    recurrence: {
      daily: "Daily",
      weekdays: "Weekdays",
      weekends: "Weekends",
      every: "Every",
      closedOn: "Closed on {days}",
      separator: " & ",
    },
    format: {
      physical: "In person",
      digital: "Online",
      hybrid: "Hybrid",
    },
  },
  search: {
    placeholder: "Search events, places…",
    open: "Search",
    close: "Close search",
    noResults: "Nothing turned up.",
    noResultsHint: "Try another place, or clear your search.",
    nothingHere: "Nothing here?",
    nothingHereWhen: "Nothing here {when}?",
    nothingInArea: "Nothing in {area}?",
    nothingInAreaWhen: "Nothing in {area} {when}?",
    noCategory: "No {category} right now?",
    noCategoryWhen: "No {category} {when}?",
    noCategoryInArea: "No {category} in {area}?",
    noCategoryInAreaWhen: "No {category} in {area} {when}?",
    emptyWhen: {
      today: "today",
      tomorrow: "tomorrow",
      week: "this week",
      weekend: "this weekend",
    },
    anyDate: "Dates",
    tryTheseDays: "Try these days",
    activeTitle: "Search results",
    places: "Places",
    showMore: "+{count} more",
  },
  time: {
    all: "All",
    today: "Today",
    tomorrow: "Tomorrow",
    week: "This week",
    weekend: "Weekend",
  },
  nav: {
    discover: "Discover",
    saved: "Saved",
    submit: "Add event",
    home: "Home",
    map: "Map",
    prefs: "Display & language",
  },
  detail: {
    directions: "Directions",
    calendar: "Add to calendar",
    calendarVia: "Add to Calendar",
    calendarGoogle: "Google",
    calendarApple: "Apple",
    calendarOutlook: "Outlook",
    calendarDownload: "Download",
    actionCalendar: "Calendar",
    share: "Share",
    actionShare: "Share",
    save: "Save",
    saved: "Saved",
    actionSave: "Save",
    interestedCount: "{count} interested",
    remind: "Remind me",
    actionRemind: "Reminder",
    remindOn: "Reminder set",
    remindVia: "Remind me",
    remindDayBefore: "Day before",
    remindDayBeforeHint: "10:00 AM",
    remindMorningOf: "Morning of",
    remindMorningOfHint: "10:00 AM",
    remindTwoHours: "2 hours before",
    remindTwoHoursHint: "Before it starts",
    remindRecommended: "Best",
    remindCancel: "Cancel reminder",
    remindSet: "Reminder set!",
    remindTooLate: "This event is too soon to remind.",
    remindNeedPermission: "Notifications blocked — allow them in Settings, then try again",
    remindNeedHomeScreen: "On iPhone, open POP Events from your Home Screen icon to enable reminders",
    remindUnsupported: "Reminders need a browser that supports notifications",
    remindFailed: "Couldn’t set reminder — try again",
    community: "Shared by the community",
    viewVenue: "View venue",
    enlargeImage: "Enlarge image",
    viewEvent: "View event",
    endedNext: "This one has ended — see what’s on today",
    buyTickets: "Buy tickets",
    saveProgram: "Save the program",
    freeAdmission: "Free admission",
    paidAdmission: "Admission: {price}",
    paidAdmissionUnknown: "Paid admission",
    admissionVaries: "Admission varies by show",
    ageHint: {
      "all-ages": "All ages",
      family: "Family-friendly",
      "18-plus": "18+",
      "21-plus": "21+",
    },
    call: "Call",
    close: "Close",
    shared: "Shared!",
    copied: "Copied to clipboard",
    lineup: "Performers",
    participants: "Participating spots",
    participantsDirectory: "See full list",
    alsoNearbyTonight: "Also nearby tonight",
    alsoNearbyToday: "Also nearby today",
    alsoNearby: "Also nearby",
    alsoOnThisStrip: "Also on this strip",
    stillOpenNearby: "Still open nearby",
    parkOnceWalk: "Park once · walk between",
    walkMinutes: "{n} min walk",
    driveMinutes: "{n} min drive",
    sameStrip: "Same strip",
    sameVenue: "Same venue",
    otherNights: "Also here",
    otherNightsAt: "Also at {venue}",
    walkableStrip: "Walkable strip",
    pocketPlaceMeta: "{pocket} · {strip}",
    opinion: {
      heading: "Tip",
      speaker: "POP Events",
      basedOn: "Based on {sources}",
      sourceJoin: " · ",
      priceLabel: "Price feel",
      priceSep: " — ",
      priceFeel: {
        free: "Free entry",
        budget: "Budget-friendly",
        moderate: "Moderate",
        upscale: "Upscale",
        varies: "Prices vary",
      },
    },
    shareVia: "Share via",
    shareMore: "More",
    shareWhatsapp: "WhatsApp",
    shareFacebook: "Facebook",
    shareInstagram: "Instagram",
    shareX: "X",
    shareTelegram: "Telegram",
    shareEmail: "Email",
    shareCopyLink: "Copy link",
    linkCopied: "Link copied!",
    facebookCopied:
      "Event copied! Tap OK, then paste into your Facebook post.",
    facebookCopyFailed:
      "Could not copy automatically. Long-press to paste after Facebook opens.",
    instagramShared:
      "Caption copied — choose Instagram in the share sheet.",
    instagramCopied:
      "Caption copied — paste it into your Instagram post.",
    instagramCopiedInsecure:
      "Caption copied. Image share needs https or localhost — not http://192.168… from your phone.",
    instagramCopyFailed:
      "Could not copy the caption. Paste the event description into Instagram.",
  },
  submit: {
    title: "Share an event",
    subtitle: "Help others discover what's happening. Hidden gems welcome.",
    eventTitle: "Event name",
    description: "What's happening?",
    date: "Date",
    time: "Time",
    location: "City / area",
    venue: "Venue",
    category: "Category",
    format: "Type",
    recurrence: "Repeats",
    recurrenceNone: "Does not repeat",
    recurrenceWeekly: "Weekly",
    recurrenceDays: "Repeat days",
    image: "Event image",
    imageHint: "Optional JPG, PNG, or WebP. Max 1 MB.",
    admission: "Admission",
    admissionUnspecified: "Not specified",
    admissionFree: "Free",
    admissionPaid: "Paid at the door",
    admissionTickets: "Tickets online",
    admissionPrice: "Door price",
    admissionPriceHint: "e.g. RD$250",
    admissionTicketUrl: "Ticket link",
    button: "Publish event",
    createEvent: "Create an event",
    success: "Published! It's live for everyone.",
    pendingSuccess:
      "Submitted for review — not live yet. We'll publish it once approved.",
    imageUploadSkipped:
      "Submitted for review without the photo — image hosting isn't set up yet. We'll still review your event.",
    error: "Something went wrong. Try again.",
    optional: "optional",
    validationTitle: "Event name needs at least 3 characters.",
    validationDescription: "Description needs at least 10 characters — say what's happening.",
    validationDate: "Please pick a valid date.",
    validationLocation: "Location needs at least 2 characters (city or area).",
    validationImage: "Image must be a JPG, PNG, or WebP under 1 MB.",
    validationAdmission:
      "Add a door price (e.g. RD$250) or a valid ticket URL when admission is set.",
  },
  saved: {
    title: "Saved events",
    empty: "No saved events yet.",
    emptyHint: "Tap the heart on any event to save it here.",
  },
  install: {
    title: "Install POP Events",
    subtitle: "Add to your home screen for quick access — works like an app.",
    button: "Install",
    menuLabel: "Install app",
    dismiss: "Not now",
    modalTitle: "Install mobile app",
    brandLine: "POP Events · North Coast Dominican Republic",
    promptBody:
      "Tap below to install the app directly on your device. Your browser will walk you through the next steps.",
    downloadButton: "Download and install now",
    preparing: "Preparing install…",
    secureBadge: "Secure lightweight PWA",
    manualTitle: "Manual install",
    iosTitle: "Add POP Events to your Home Screen",
    iosSubtitle: "Just 3 quick steps in Safari:",
    iosStep1: "Tap the Share button in the bar below",
    iosStep2: "Scroll down and tap \"Add to Home Screen\"",
    iosStep3: "Tap \"Add\" — the app appears on your Home Screen",
    androidTitle: "Install POP Events",
    androidStep1: "Open your browser menu (⋮)",
    androidStep2: "Tap \"Install app\" or \"Add to Home screen\"",
    done: "Got it",
  },
  footer: {
    tagline: "POP Events · North Coast Dominican Republic",
    blurb:
      "Live music, beach nights, and local gatherings across Puerto Plata, Sosúa, and Cabarete.",
    builtWith: "Built with ❤️ by",
    partners: "For hotels & partners",
    cruise: "Cruise day",
    venues: "Venues",
    map: "Events map",
    support: "Support POP",
    sponsors: "Sponsors",
    follow: "Follow POP Events",
    legal: "Legal",
    privacy: "Privacy",
    dataDisclaimer: "Data disclaimer",
    dataSources: "Data sources",
    dataDeletion: "Data deletion",
    navPlaces: "Explore",
    navWhen: "When",
    navMore: "More",
  },
  map: {
    title: "North Coast map",
    subtitle: "Tonight and this weekend on a pitched 3D map",
    pinCount: "{count} spots",
    empty: "No pinned events for this filter — try Weekend or All.",
    pinSheetLabel: "Events at this place",
    eventHere: "{count} event here",
    eventsHere: "{count} events here",
    prevPin: "Previous pin",
    nextPin: "Next pin",
    openCruise: "Cruise plan",
    newBadge: "MAP",
    pinsCoach:
      "Choose an area up top, then tap a pin — photos load as you explore.",
    pinsCoachDismiss: "Got it",
    venuePinSheetLabel: "This place",
    venueNoEvents: "No upcoming events pinned here right now.",
    openVenue: "Open venue",
    loopPinSheetLabel: "Cruise loop",
    loopHere: "Cruise loop · {count} stops",
    openLoop: "View loop",
    readMore: "Read more",
    whenFilter: "When",
    when: {
      today: "Today",
      weekend: "Weekend",
      all: "All",
    },
    metaTitle: "North Coast events map | POP Events",
    metaDescription:
      "3D map of Puerto Plata, Sosúa, and Cabarete with pins for tonight and this weekend — tap a pin for the event card and directions.",
  },
  alerts: {
    title: "Before you go",
    closure: "Closed",
    temporary: "Temp closed",
    repair: "Closed for repair",
    coming: "Coming",
    watch: "Heads-up",
    closedNotice: "Temporarily closed — check before you plan a visit.",
    reopensOn: "Reopens {date}",
    reopensAround: "Expected reopen around {date}",
  },
  holidayHours: {
    eyebrow: "New Year week",
    dismiss: "Got it",
    banner:
      "New Year week: daily and repeating events may differ. Call or WhatsApp the venue before you go.",
  },
  cruise: {
    metaTitle: "Puerto Plata cruise day from {port} | POP Events",
    metaDescription:
      "What actually fits before you sail from {port}: walkable downtown loops, taxi times, and today’s events — not the ship excursion desk.",
    eyebrow: "Cruise day",
    shipPill: "I'm on a ship today",
    planThisShip: "I'm on this ship",
    ashoreToday: "I'm ashore — where to watch",
    choosePort: "Which port did you dock at?",
    noShipsAtPort: "No ships at {port} today",
    shipsAtOtherPort: "Today’s ships are at {port}.",
    switchToPort: "See {port}",
    otherAboard: "Other time",
    cardTimeDifferent: "My card has a different time",
    backBy: "Back by {time}",
    returnBy: "Back on the ship by {time}",
    shipsDockMorning: "Ships dock this morning.",
    portLabel: "Your port",
    tainoBay: "Taino Bay",
    amberCove: "Amber Cove",
    tainoBayHint:
      "Village at the pier. Pool and lazy river are free. Centro is a walk. Agree any taxi fare before you sit.",
    amberCoveHint:
      "Village at the pier. Aqua Zone is free. Taxi to Centro is about 20–25 min. Agree the fare before you sit.",
    tainoBayTagline:
      "Stay in the village (lazy river, pool, shows) or walk to the Malecón and Fortaleza — a cruise day that actually fits before you sail from Taino Bay.",
    amberCoveTagline:
      "Stay in the village (Aqua Zone pool, slides, Sky Bar) or taxi to Cofresí and Maimón — what actually fits before you sail from Amber Cove.",
    tainoBaySailedTagline:
      "Ships have left Taino Bay — pier walks are done. Here’s tonight in Centro, the Malecón, and the rest of the North Coast.",
    amberCoveSailedTagline:
      "Ships have left Amber Cove — no more ship-day loops. Here’s tonight around Cofresí, Maimón, and the North Coast.",
    allAboard: "Back on ship by",
    allAboardHelp: "When do you need to be back on the ship?",
    allAboardHint: "Use the time on your cruise card.",
    allAboardTypical: "Ships today",
    leaveBy: "Be back at the pier by {time}",
    leaveByNow: "Head back to the ship now",
    minutesLeft: "{duration} until you should leave",
    pastLeave: "If your ship is still docked, go back to the pier now.",
    shipsSailed: "Most ships have already left.",
    sailedEyebrow: "Staying ashore",
    sailedLoopsTitle: "Ship-day walks are over",
    sailedLoopsBody:
      "The ships have left the pier, so ready-made loops from the ship no longer apply. Switch to tonight on the North Coast — dinner, bars, and what’s open near here.",
    leaveNowLoopsTitle: "Too late to start a loop",
    leaveNowLoopsBody:
      "There isn’t enough time left before all-aboard. If your ship is still docked, head back now — don’t start a new walk or taxi loop.",
    taxiTipTaino:
      "The village is at the pier — pool and lazy river are free. Walk downtown if you leave the gates. Agree any taxi fare before you sit.",
    taxiTipAmber:
      "The village is at the pier — Aqua Zone pool and slides are free. Taxi to Centro is about 20–25 min. Agree the fare before you sit.",
    itinerariesTitle: "Ready-made loops",
    itineraryMinutes: "~{minutes} min",
    viewRoute: "View route",
    shareLoop: "Share loop",
    copyLink: "Copy link",
    linkCopied: "Link copied",
    fromTheShip: "From the ship",
    stopHere: "Stop {n}",
    backToTheShip: "Back to the ship",
    walkToStop: "{minutes} min walk to {stop}",
    taxiToStop: "{minutes} min taxi to {stop}",
    walkBackToShip: "{minutes} min walk back to the ship",
    taxiBackToShip: "{minutes} min taxi back to the ship",
    routeUnavailable:
      "Street map is unavailable right now — use the stop list below.",
    loopMetaTitle: "{loop} from {port} | POP Events",
    loopMetaDescription:
      "{body} Map the loop from the ship before you leave the pier.",
    backToCruiseDay: "Back to cruise day",
    stopsTitle: "Stops",
    routeTitle: "The route",
    fitsTitle: "Fits before you sail",
    moreFits: "More that still fits",
    skipTitle: "Skip today",
    skipTaino:
      "Cabarete, Sosúa, and Damajagua are long taxis. The ship already sells those — stay in the village or walk Centro.",
    skipAmber:
      "Sosúa, Cabarete, and Damajagua usually miss the ship. Stay in the village or near Maimón unless you have 5+ hours left.",
    exit: "See the full North Coast calendar",
    walk: "{minutes} min walk",
    taxi: "{minutes} min taxi",
    visit: "~{minutes} min visit",
    tight: "Tight on time",
    loopTooLate: "Won't fit before you sail",
    venuesTitle: "Near this port",
    venuesTitleSailed: "Tonight near this port",
    loops: {
      "taino-walk": {
        title: "Walk downtown",
        body: "Fortaleza, the Malecón letters, Umbrella Street, Amber Museum — no taxi.",
      },
      "taino-culture": {
        title: "Rum, cigars & plaza",
        body: "A shorter authentic loop if you already did a ship tour this morning.",
      },
      "amber-local": {
        title: "Stay near the port",
        body: "Village pool day first — then lunch on Maimón, Ocean World, or Cofresí beach if you leave the gates.",
      },
      "amber-centro": {
        title: "Taxi to Centro",
        body: "Worth it only with a long window. Fortaleza + Umbrella Street + Amber Museum.",
      },
    },
  },
  newsletter: {
    title: "This weekend, in your inbox",
    body: "A short Friday email with what’s on in Puerto Plata, Sosúa, and Cabarete. Free — unsubscribe any time.",
    placeholder: "you@email.com",
    button: "Get the list",
    success: "You’re in — look for Friday’s weekend list.",
    error: "Could not subscribe right now. Please try again.",
    privacy: "We’ll only send the weekend list.",
    privacyLink: "Privacy",
    unsubscribeTitle: "Unsubscribed",
    unsubscribeBody:
      "You’re off the weekend list. You can subscribe again from the home page any time.",
    unsubscribeMissing:
      "That unsubscribe link is missing or already used. If you still get email, tap Unsubscribe in the latest message or write popeventdr@gmail.com.",
    home: "Back to events",
  },
  supportNudge: {
    title: "Keep POP free for the next traveler",
    body: "No paywall, no selling your data. Most gifts are about $12 — pitch in if you can.",
    cta: "Support POP",
    dismiss: "Remind me later",
  },
  cities: {
    browseTopCategories: "What are you into?",
    eventsIn: "Events in",
    lookingIn: "All Events in",
    lookingInWithCategory: "{category} Events in",
    lookingOnRegionWithCategory: "{category} Events on the",
    regionName: "North Coast",
    chooseArea: "Choose area",
    eventCount: "{count}",
  },
  price: {
    free: "Free entry",
    paid: "Tickets",
    ariaLabel: "Admission",
    showAll: "Show all admissions",
    showFilters: "Show admission filters",
    hideFilters: "Hide admission filters",
  },
  lang: {
    en: "EN",
    es: "ES",
    fr: "FR",
    switchTo: "Switch language",
  },
  theme: {
    label: "Theme",
    light: "Light mode",
    dark: "Dark mode",
  },
  weather: {
    ariaLabel: "North Coast weather",
    location: "Puerto Plata, Dominican Republic",
    wind: "Wind",
    precip: "Precip",
    pressure: "Pressure",
    loading: "Loading…",
    unavailable: "Weather unavailable",
    unitToggle: "Temperature unit",
    conditions: {
      clear: "Clear",
      partlyCloudy: "Partly cloudy",
      overcast: "Overcast",
      fog: "Fog",
      drizzle: "Drizzle",
      rain: "Rain",
      snow: "Snow",
      thunderstorm: "Thunderstorm",
    },
  },
  venues: {
    title: "Popular venues",
    local: "Local favorites",
    visitor: "Visitor favorites",
    localHint: "Where Dominicans go out on the North Coast",
    localHintIn: "Where Dominicans go out in {area}",
    visitorHint: "Beach bars, resorts, and classic visitor spots",
    visitorHintIn: "Beach bars, resorts, and classic visitor spots in {area}",
    directory: {
      title: "Venues",
      metaTitle:
        "Venues in Puerto Plata, Sosúa & Cabarete | POP Events",
      metaDescription:
        "Bars, beaches, clubs, and resorts with events in Puerto Plata, Sosúa, and Cabarete — upcoming nights and local tips from POP Events.",
      intro:
        "A–Z places that host nights out on the North Coast — open a venue for schedule, tips, and how to get there.",
      seeAll: "See all venues",
      letterNav: "Jump to letter",
      upcomingOne: "{count} upcoming event",
      upcomingMany: "{count} upcoming events",
    },
    eventsAt: "Upcoming events",
    upcomingTab: "Upcoming",
    pastTab: "Past",
    pastEvents: "Past events",
    noPastEvents: "No past events listed for this venue yet.",
    scheduleTabs: "Venue schedule",
    noEvents: "No upcoming events at this venue yet.",
    staleSchedule: "Last listed: {dates}.",
    howToGetThere: "See how to get there",
    showMap: "See the area",
    streetView: "Street View",
    streetViewLoading: "Loading Street View…",
    streetViewUnavailable: "Street View isn't available at this spot.",
    streetViewError: "Couldn't load Street View.",
    website: "Website",
    instagram: "Instagram",
    restaurantWeekParticipant: "Restaurant Week RD",
    startingFrom: "Where are you starting from?",
    startingFromPlaceholder: "Hotel, address, or neighborhood…",
    startingFromRequired: "Enter a starting place or use your location.",
    useMyLocation: "Near me",
    getDirections: "Get directions",
    routeLoading: "Finding route…",
    routeError: "Couldn't draw a route. Try a clearer starting place.",
    routeSummary: "About {distance} · {minutes} min drive",
    locationDenied: "Location access was denied. Enter a starting place instead.",
    geocodeError: "Couldn't find that place. Try a clearer address nearby.",
    assessment: {
      heading: "Tip",
      eventHeading: "Venue tip",
      speaker: "POP Events",
      basedOn: "Based on {sources}",
      googleSource: "Google reviews ({rating} · {count})",
      editorialSource: "local North Coast intel",
      sourceJoin: " + ",
      themeLead: "Think {themes}.",
      themeJoin: ", ",
      themeAnd: ", and ",
      crowd: {
        local: "Locals",
        visitor: "Visitors",
        mixed: "Mixed crowd",
        family: "Families",
        nightlife: "Nightlife",
      },
      verdicts: {
        strong_visitor_nightlife:
          "Visitors keep ending up here for a night out — and honestly, we get why.",
        strong_visitor_beach:
          "When guests ask for a beach pick, this is one we actually send people to.",
        strong_local_nightlife:
          "Ask a local where the night really happens — this place comes up a lot.",
        strong_local_food:
          "This is the kind of food spot locals recommend to each other, not just to tourists.",
        strong_mixed_food_nightlife:
          "Come hungry, stay for the night — it works for both crowds.",
        solid_visitor_activity:
          "A solid stop when you're mapping out a visitor day and want something that delivers.",
        solid_local_culture:
          "Worth the culture stop if you're curious beyond the beach circuit.",
        popular_public_space:
          "Open, busy, and hard to miss — a public spot people actually use.",
        reliable_visitor_pick:
          "Not the flashiest option — just a reliably good call when visitors need a sure thing.",
        local_favorite_night:
          "Local night-out energy. If that's what you came for, start here.",
      },
      themes: {
        sunset_views: "sunset views",
        live_music: "live music",
        busy_weekends: "busy weekends",
        easy_to_find: "easy to find",
        loud_late: "loud after late",
        dominican_plates: "Dominican plates",
        beachfront: "beachfront vibes",
        kite_scene: "kite scene energy",
        family_friendly: "family-friendly pace",
        tourist_crowds: "tourist crowds",
        dance_floor: "a real dance floor",
        expat_crowd: "an expat crowd",
        good_for_guests: "easy for hotel guests",
        attentive_service: "attentive service",
        water_sports: "water sports",
        free_access: "free access",
        ocean_views: "ocean views",
        resort_shows: "resort shows",
        food_park_vibe: "food-park energy",
        heritage_site: "heritage vibes",
        adventure_park: "adventure-park thrills",
        rum_tasting: "rum tasting",
        cigar_tour: "a cigar tour",
        museum_visit: "a museum visit",
        surf_break: "a surf break",
        golf_course: "a golf course",
        karaoke: "karaoke",
        workshop: "a hands-on workshop",
        boat_trip: "a boat trip",
        baseball: "baseball",
        snorkeling: "snorkeling",
        photo_spot: "photo ops",
        chocolate_tour: "a chocolate tour",
        countryside: "countryside vibes",
        cowork_space: "cowork space",
        open_mic: "open mic nights",
      },
    },
  },
  push: {
    title: "Weekend alerts",
    subtitle: "Get notified when new events pop up near you",
    enabled: "Alerts on",
    enabledHint: "You'll hear about new weekend events",
  },
  moderate: {
    title: "Moderation queue",
    empty: "No pending events.",
    emptyPendingHint: "Nothing waiting — check Live for published community posts.",
    emptyLive: "No recent live community listings.",
    emptyRejected: "No unpublished community listings.",
    emptyHidden: "No live-hidden listings.",
    tabPending: "Pending",
    tabLive: "Live",
    tabRejected: "Unpublished",
    tabHidden: "Hidden",
    approve: "Approve",
    reject: "Reject",
    rejectConfirm: "Reject this submission? It leaves the public site and can be restored later.",
    approved: "Approved — now live on POP Events",
    rejected: "Rejected — hidden from the site",
    restored: "Restored — live again on POP Events",
    unpublish: "Unpublish",
    unpublishConfirm:
      "Unpublish this listing? It leaves the public site and can be restored later.",
    unpublished: "Unpublished — hidden from the site",
    hide: "Hide live",
    hideConfirm:
      "Hide this listing from the public site now? Seeds and community posts both work — restore anytime from Hidden.",
    hidden: "Hidden from the live site",
    unhide: "Show again",
    unhidden: "Shown again on the live site",
    hideIdLabel: "Hide any listing by id or URL",
    hideIdPlaceholder: "event-id or /en/event/…",
    hideSubmit: "Hide now",
    deleteForever: "Delete forever",
    deleteForeverConfirm:
      "Permanently delete this event? This cannot be undone.",
    deletedForever: "Deleted permanently",
    rejectAllPending: "Reject all pending",
    rejectAllConfirm:
      "Reject every pending item? They stay recoverable under Unpublished — not deleted.",
    rejectAllDone: "Rejected {count} pending items",
    restore: "Restore",
    preview: "Preview",
    previewBanner: "Moderator preview — not published yet",
    approvedOpen: "Open live listing",
    viewListing: "View listing",
    source: "Source",
    unauthorized: "Invalid moderator key.",
    unauthorizedHint:
      "That key didn’t match. Reveal MODERATOR_SECRET in Netlify → Site configuration → Environment variables, paste it below, then Unlock.",
    keyRequired: "Unlock the moderation queue",
    keyRequiredHint:
      "Paste MODERATOR_SECRET from Netlify once. This browser stays unlocked for 90 days — bookmark /en/moderate after that.",
    keyLabel: "Moderator key",
    keyPlaceholder: "MODERATOR_SECRET",
    keySubmit: "Unlock queue",
    signOut: "Sign out",
    notConfigured: "Moderator secret is not set on the server.",
    notConfiguredHint:
      "Add MODERATOR_SECRET in Netlify → Environment variables, then redeploy.",
    firebaseRequired: "Firebase not connected.",
    firebaseHint: "Set FIREBASE_SERVICE_ACCOUNT_JSON in Netlify and redeploy.",
    refresh: "Refresh",
    viewLive: "View live site",
    duplicateWarning: "Possible duplicate",
    duplicateLive: "Already live as “{title}” — approving creates a second listing. Prefer Reject.",
    duplicatePending: "Similar pending item: “{title}”. Reject one to avoid doubles.",
  },
  a11y: {
    skipToContent: "Skip to main content",
    pullToReload: "Pull to reload",
    releaseToReload: "Release to reload",
    reloading: "Reloading",
  },
};
