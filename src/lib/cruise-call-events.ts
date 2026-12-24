import type { Locale } from "@/i18n/config";
import {
  CRUISE_PORTS,
  formatAllAboardParam,
  formatClockMinutes,
  getDatedCruiseCalls,
  type CruisePortSlug,
  type DatedCruiseCall,
} from "@/lib/cruise";
import { localDateISO } from "@/lib/event-dates";
import { venueDetailPath } from "@/lib/event-navigation";
import type { Event, EventOpinion } from "@/lib/types";

export const CRUISE_CALL_ID_PREFIX = "cruise-call-";

const PORT_COPY: Record<
  CruisePortSlug,
  { name: Record<Locale, string>; address: string; sourceUrl: string }
> = {
  "taino-bay": {
    name: { en: "Taino Bay", es: "Taino Bay", fr: "Taino Bay" },
    address: "Av. Antigua Vía Férrea, Muelle Turístico, Puerto Plata",
    sourceUrl: "https://www.porttainobay.com",
  },
  "amber-cove": {
    name: { en: "Amber Cove", es: "Amber Cove", fr: "Amber Cove" },
    address: "KM 10 Carretera Puerto Plata–Navarrete, Bahía de Maimón",
    sourceUrl: "https://www.ambercoveport.com",
  },
};

/** Wikimedia / port heroes keyed by datedCall ship slug. */
const SHIP_IMAGE_FILES: Record<string, string> = {
  "msc-grandiosa": "cruise-ship-msc-grandiosa.jpg",
  "carnival-celebration": "cruise-ship-carnival-celebration.jpg",
  "carnival-sunshine": "cruise-ship-carnival-sunshine.jpg",
  "adventure-of-the-seas": "cruise-ship-adventure-of-the-seas.jpg",
  "allure-of-the-seas": "cruise-ship-allure-of-the-seas.jpg",
  "brilliance-of-the-seas": "cruise-ship-brilliance-of-the-seas.jpg",
  "brilliant-lady": "cruise-ship-brilliant-lady.jpg",
  "britannia": "cruise-ship-britannia.jpg",
  "caribbean-princess": "cruise-ship-caribbean-princess.jpg",
  "carnival-conquest": "cruise-ship-carnival-conquest.jpg",
  "carnival-magic": "cruise-ship-carnival-magic.jpg",
  "carnival-mardi-gras": "cruise-ship-carnival-mardi-gras.jpg",
  "carnival-miracle": "cruise-ship-carnival-miracle.jpg",
  "carnival-pride": "cruise-ship-carnival-pride.jpg",
  "carnival-vista": "cruise-ship-carnival-vista.jpg",
  "celebrity-apex": "cruise-ship-celebrity-apex.jpg",
  "celebrity-beyond": "cruise-ship-celebrity-beyond.jpg",
  "celebrity-reflection": "cruise-ship-celebrity-reflection.jpg",
  "celebrity-xcel": "cruise-ship-celebrity-xcel.jpg",
  "coral-princess": "cruise-ship-coral-princess.jpg",
  "costa-fascinosa": "cruise-ship-costa-fascinosa.jpg",
  "disney-destiny": "cruise-ship-disney-destiny.jpg",
  "disney-dream": "cruise-ship-disney-dream.jpg",
  "enchanted-princess": "cruise-ship-enchanted-princess.jpg",
  "eurodam": "cruise-ship-eurodam.jpg",
  "explora-i": "cruise-ship-explora-i.jpg",
  "explorer-of-the-seas": "cruise-ship-explorer-of-the-seas.jpg",
  "harmony-of-the-seas": "cruise-ship-harmony-of-the-seas.jpg",
  "independence-of-the-seas": "cruise-ship-independence-of-the-seas.jpg",
  "island-princess": "cruise-ship-island-princess.jpg",
  "jewel-of-the-seas": "cruise-ship-jewel-of-the-seas.jpg",
  "mein-schiff-5": "cruise-ship-mein-schiff-5.jpg",
  // Nov 20 calendar label; the published call that day is Explora III.
  "msc-explora": "cruise-ship-msc-explora-iii.jpg",
  "msc-explora-iii": "cruise-ship-msc-explora-iii.jpg",
  "msc-meraviglia": "cruise-ship-msc-meraviglia.jpg",
  "msc-poesia": "cruise-ship-msc-poesia.jpg",
  "msc-seashore": "cruise-ship-msc-seashore.jpg",
  "msc-seaside": "cruise-ship-msc-seaside.jpg",
  "msc-world-america": "cruise-ship-msc-world-america.jpg",
  "nieuw-amsterdam": "cruise-ship-nieuw-amsterdam.jpg",
  "nieuw-statendam": "cruise-ship-nieuw-statendam.jpg",
  "norwegian-aqua": "cruise-ship-norwegian-aqua.jpg",
  "norwegian-bliss": "cruise-ship-norwegian-bliss.jpg",
  "norwegian-escape": "cruise-ship-norwegian-escape.jpg",
  "norwegian-getaway": "cruise-ship-norwegian-getaway.jpg",
  // Calendar label for the Oceania Insignia call.
  "norwegian-insignia": "cruise-ship-norwegian-insignia.jpg",
  "norwegian-jewel": "cruise-ship-norwegian-jewel.jpg",
  "norwegian-luna": "cruise-ship-norwegian-luna.jpg",
  "norwegian-pearl": "cruise-ship-norwegian-pearl.jpg",
  "norwegian-prima": "cruise-ship-norwegian-prima.jpg",
  "oasis-of-the-seas": "cruise-ship-oasis-of-the-seas.jpg",
  "oceania-marina": "cruise-ship-oceania-marina.jpg",
  "regal-princess": "cruise-ship-regal-princess.jpg",
  "resilient-lady": "cruise-ship-resilient-lady.jpg",
  "ritz-ilma": "cruise-ship-ritz-ilma.jpg",
  "seabourn-ovation": "cruise-ship-seabourn-ovation.jpg",
  "sky-princess": "cruise-ship-sky-princess.jpg",
  "star-princess": "cruise-ship-star-princess.jpg",
  "sun-princess": "cruise-ship-sun-princess.jpg",
  "zuiderdam": "cruise-ship-zuiderdam.jpg",
};

const GENERIC_SHIP_IMAGE = "cruise-ship-generic.jpg";

export function isCruiseCallEventId(id: string | null | undefined): boolean {
  return Boolean(id?.startsWith(CRUISE_CALL_ID_PREFIX));
}

export function isCruiseCallEvent(
  event: Pick<Event, "id"> | string,
): boolean {
  return isCruiseCallEventId(typeof event === "string" ? event : event.id);
}

export function cruiseCallEventId(call: Pick<DatedCruiseCall, "id">): string {
  return `${CRUISE_CALL_ID_PREFIX}${call.id}`;
}

export function datedCruiseCallByEventId(
  eventId: string,
): DatedCruiseCall | null {
  if (!isCruiseCallEventId(eventId)) return null;
  const callId = eventId.slice(CRUISE_CALL_ID_PREFIX.length);
  return getDatedCruiseCalls().find((call) => call.id === callId) ?? null;
}

function shipSlug(ship: string): string {
  return ship
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function cruiseCallImageFile(ship: string): string {
  return SHIP_IMAGE_FILES[shipSlug(ship)] ?? GENERIC_SHIP_IMAGE;
}

export function cruiseCallImageUrl(ship: string): string {
  return `/events/${cruiseCallImageFile(ship)}`;
}

function formatCruiseCallTime(call: DatedCruiseCall): string {
  // Catalog clocks stay AM/PM so live-status parsing works in every locale.
  return `${formatClockMinutes(call.arriveMinutes, "en")} – ${formatClockMinutes(call.sailMinutes, "en")}`;
}

function shortDateLabel(dateISO: string, locale: Locale): string {
  const date = new Date(`${dateISO}T16:00:00.000Z`);
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(date);
}

function cruiseCallTitle(
  call: DatedCruiseCall,
  locale: Locale,
): string {
  const port = PORT_COPY[call.port].name[locale];
  const day = shortDateLabel(call.date, locale);
  if (locale === "es") return `${call.ship} en ${port} · ${day}`;
  if (locale === "fr") return `${call.ship} à ${port} · ${day}`;
  return `${call.ship} at ${port} · ${day}`;
}

function cruiseCallDescription(
  call: DatedCruiseCall,
  locale: Locale,
): string {
  const port = PORT_COPY[call.port].name[locale];
  const arrive = formatClockMinutes(call.arriveMinutes, locale);
  const sail = formatClockMinutes(call.sailMinutes, locale);
  const aboard = formatClockMinutes(call.allAboardMinutes, locale);
  if (call.port === "taino-bay") {
    if (locale === "es") {
      return `${call.ship} atraca en ${port} el ${call.date} (aprox. ${arrive}–${sail}). Los pasajeros usan el pueblo del muelle; el público puede ver la llegada y la zarpa desde Fortaleza San Felipe y el Malecón. El pueblo no es un pase de día público. All-aboard habitual ${aboard} — confirma en la tarjeta del crucero. Horario sujeto a cambios.`;
    }
    if (locale === "fr") {
      return `${call.ship} fait escale à ${port} le ${call.date} (env. ${arrive}–${sail}). Les passagers utilisent le village du quai ; le public peut voir l’arrivée et le départ depuis Fortaleza San Felipe et le Malecón. Le village n’est pas un day pass public. All-aboard habituel ${aboard} — confirmez sur la carte de croisière. Horaires susceptibles de changer.`;
    }
    return `${call.ship} calls at ${port} on ${call.date} (approx. ${arrive}–${sail}). Cruise passengers use the pier village; the public can watch arrival and sail-away from Fortaleza San Felipe and the Malecón. The village is not a public day pass. Typical all-aboard ${aboard} — confirm on the cruise card. Times subject to change.`;
  }
  if (locale === "es") {
    return `${call.ship} atraca en ${port} el ${call.date} (aprox. ${arrive}–${sail}). El pueblo de Amber Cove es solo para pasajeros. Centro y Cofresí piden taxi. All-aboard habitual ${aboard} — confirma en la tarjeta del crucero. Horario sujeto a cambios.`;
  }
  if (locale === "fr") {
    return `${call.ship} fait escale à ${port} le ${call.date} (env. ${arrive}–${sail}). Le village d’Amber Cove est réservé aux passagers. Centro et Cofresí demandent un taxi. All-aboard habituel ${aboard} — confirmez sur la carte de croisière. Horaires susceptibles de changer.`;
  }
  return `${call.ship} calls at ${port} on ${call.date} (approx. ${arrive}–${sail}). The Amber Cove village is cruise-passenger only. Centro and Cofresí need a taxi. Typical all-aboard ${aboard} — confirm on the cruise card. Times subject to change.`;
}

export function cruiseCallToEvent(
  call: DatedCruiseCall,
  locale: Locale,
): Event {
  const port = CRUISE_PORTS[call.port];
  const portCopy = PORT_COPY[call.port];
  return {
    id: cruiseCallEventId(call),
    title: cruiseCallTitle(call, locale),
    description: cruiseCallDescription(call, locale),
    searchText: `${call.ship} ${portCopy.name.en} ${portCopy.name.es} cruise ship puerto plata`,
    date: call.date,
    time: formatCruiseCallTime(call),
    location: "Puerto Plata",
    venue: portCopy.name[locale],
    venueSlug: call.port,
    address: portCopy.address,
    lat: port.lat,
    lng: port.lng,
    category: "adventure",
    categories: ["culture"],
    format: "physical",
    isFree: true,
    sourceType: "seed",
    sourceUrl: portCopy.sourceUrl,
    lineup: [call.ship],
    imageEmoji: "🚢",
    imageUrl: cruiseCallImageUrl(call.ship),
  };
}

/**
 * Today’s dated calls as events. Pass `includePast` to keep earlier loaded
 * months for venue Past tabs. Future calls stay off lists; detail lookup
 * still uses {@link cruiseCallEventById}.
 */
export function cruiseCallEventsForLocale(
  locale: Locale,
  now: Date = new Date(),
  options: { includePast?: boolean } = {},
): Event[] {
  const today = localDateISO(now);
  return getDatedCruiseCalls().filter((call) =>
    options.includePast ? call.date <= today : call.date === today,
  ).map((call) => cruiseCallToEvent(call, locale));
}

export function cruiseCallEventById(
  id: string,
  locale: Locale,
): Event | null {
  const call = datedCruiseCallByEventId(id);
  return call ? cruiseCallToEvent(call, locale) : null;
}

export function cruiseCallPlanHref(
  locale: Locale,
  eventId: string,
): string | null {
  const call = datedCruiseCallByEventId(eventId);
  if (!call) return null;
  return `/${locale}/cruise/${call.port}?allAboard=${formatAllAboardParam(call.allAboardMinutes)}`;
}

/** Public watch spot — the pier villages are cruise-passenger only. */
export function cruiseCallAshoreHref(
  locale: Locale,
  eventId: string,
): string | null {
  const call = datedCruiseCallByEventId(eventId);
  if (!call) return null;
  const slug =
    call.port === "taino-bay" ? "fortaleza-san-felipe" : "playa-cofresi";
  return venueDetailPath(locale, slug);
}

export function cruiseCallOpinion(event: Event): EventOpinion | null {
  const call = datedCruiseCallByEventId(event.id);
  if (!call) return null;
  const aboard = formatClockMinutes(call.allAboardMinutes, "en");
  if (call.port === "taino-bay") {
    return {
      eventId: event.id,
      body: `Passengers: tap I’m on this ship and keep all-aboard near ${aboard}. Shore-side: watch from Fortaleza or the Malecón — the pier village stays passenger-only.`,
      localized: {
        es: `Pasajeros: toca Estoy en este barco y deja el all-aboard cerca de ${formatClockMinutes(call.allAboardMinutes, "es")}. En tierra: mira desde Fortaleza o el Malecón — el pueblo del muelle sigue solo para pasajeros.`,
        fr: `Passagers : touchez Je suis sur ce navire et gardez l’all-aboard vers ${formatClockMinutes(call.allAboardMinutes, "fr")}. À terre : regardez depuis Fortaleza ou le Malecón — le village du quai reste réservé aux passagers.`,
      },
      priceFeel: "free",
      priceNote:
        "Free to watch from Fortaleza/Malecón — pier village cruise passengers only",
      priceNoteLocalized: {
        es: "Gratis desde Fortaleza/Malecón — pueblo del muelle solo pasajeros",
        fr: "Gratuit depuis Fortaleza/Malecón — village du quai réservé aux passagers",
      },
      attribution: "POP research · APORDOM / Amber Cove December 2026 slate",
      researchNotes: `Generated cruise call ${call.id}; sail ${call.sailMinutes} all-aboard ${call.allAboardMinutes}.`,
      updatedAt: "2026-12-23T12:00:00.000Z",
    };
  }
  return {
    eventId: event.id,
    body: `Passengers: tap I’m on this ship and keep all-aboard near ${aboard}. Shore-side: Amber Cove village is passenger-only — Cofresí or a Centro taxi, not a public day pass.`,
    localized: {
      es: `Pasajeros: toca Estoy en este barco y deja el all-aboard cerca de ${formatClockMinutes(call.allAboardMinutes, "es")}. En tierra: el pueblo de Amber Cove es solo para pasajeros — Cofresí o taxi al Centro, no un pase de día público.`,
      fr: `Passagers : touchez Je suis sur ce navire et gardez l’all-aboard vers ${formatClockMinutes(call.allAboardMinutes, "fr")}. À terre : le village d’Amber Cove est réservé aux passagers — Cofresí ou taxi vers Centro, pas un day pass public.`,
    },
    priceFeel: "free",
    priceNote: "Village is cruise passengers only — no public day pass",
    priceNoteLocalized: {
      es: "El pueblo es solo para pasajeros — no hay pase de día público",
      fr: "Village réservé aux passagers — pas de day pass public",
    },
    attribution: "POP research · APORDOM / Amber Cove December 2026 slate",
    researchNotes: `Generated cruise call ${call.id}; sail ${call.sailMinutes} all-aboard ${call.allAboardMinutes}.`,
    updatedAt: "2026-12-23T12:00:00.000Z",
  };
}

export function mergeCruiseCallEvents(
  events: Event[],
  locale: Locale,
  now: Date = new Date(),
  options: { includePast?: boolean } = {},
): Event[] {
  const generated = cruiseCallEventsForLocale(locale, now, options);
  if (generated.length === 0) return events;
  const seen = new Set(events.map((event) => event.id));
  const extra = generated.filter((event) => !seen.has(event.id));
  return extra.length === 0 ? events : [...events, ...extra];
}
