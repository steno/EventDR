import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import {
  venueMatchesCity,
  type CitySlug,
} from "@/lib/cities";
import { localDateISO } from "@/lib/event-dates";
import { eventDetailPath, venueDetailPath } from "@/lib/event-navigation";
import { VENUE_AUDIENCE_POOLS } from "@/lib/home-layout";
import type { Venue } from "@/lib/types";

/**
 * Max notices in the Before you go modal.
 * Closures are the point of the sheet — keep room for every active window.
 */
export const HOME_ALERTS_LIMIT = 8;

export type AlertKind = "closure" | "coming" | "watch";

/**
 * Closure badge for “Before you go”.
 * - closed: until further notice / no reopen date
 * - temporary: known short window (holiday, pause, seasonal)
 * - repair: remodel, rebuild, maintenance, refurbishment
 */
export type ClosureStatus = "closed" | "temporary" | "repair";

export type AlertHref =
  | { type: "event"; id: string }
  | { type: "venue"; slug: string }
  | { type: "url"; href: string };

export type EditorialAlert = {
  id: string;
  kind: AlertKind;
  /** Inclusive first local calendar day. Omit = already live. */
  from?: string;
  /** Inclusive last local calendar day. Omit = no expiry. */
  until?: string;
  /** Omit = show in every home area (day-trip relevant). */
  citySlugs?: CitySlug[];
  /**
   * Venues to mark temporarily closed while this closure alert is active.
   * Needed when `href` points at an event page rather than the venue.
   */
  closesVenueSlugs?: string[];
  /**
   * Event ids at a closed venue that should still list (e.g. a civic
   * groundbreaking while the attraction ride stays shut).
   */
  exceptEventIds?: string[];
  /**
   * Required when `kind` is `closure`. Drives the modal badge
   * (Closed / Temp closed / Closed for repair).
   */
  closureStatus?: ClosureStatus;
  /**
   * Known reopen day (`YYYY-MM-DD`) or year (`YYYY`) when guests can go again.
   * Shown as a separate “Reopens …” line. Omit when unknown — keep `summary` to one short line.
   */
  reopensOn?: string;
  href: AlertHref;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
};

export type HomeAlert = {
  id: string;
  kind: AlertKind;
  /** Inclusive last local day — used for same-day Heads-up sort. */
  until?: string;
  closureStatus?: ClosureStatus;
  /** Localized reopen line, e.g. "Reopens Oct 27, 2026". */
  reopensLabel?: string;
  href: string;
  external: boolean;
  title: string;
  summary: string;
};

/**
 * Sort rank for the modal (lower first).
 * Same-day Heads-ups beat closures; longer watches stay below closures.
 */
function alertSortRank(
  alert: Pick<HomeAlert, "kind"> & { until?: string },
  today: string,
): number {
  if (alert.kind === "watch" && alert.until === today) return 0;
  if (alert.kind === "closure") return 1;
  if (alert.kind === "watch") return 2;
  return 3; // coming
}

const FEATURED_SLUGS = new Set<string>([
  ...VENUE_AUDIENCE_POOLS.visitor,
  ...VENUE_AUDIENCE_POOLS.local,
]);

const REOPEN_DATE_LOCALES: Record<Locale, string> = {
  en: "en-US",
  es: "es-DO",
  fr: "fr-FR",
};

/** Format `reopensOn` for the modal line (year-only or calendar day). */
export function formatAlertReopensOn(
  reopensOn: string,
  locale: Locale,
  dict: Dictionary,
): string {
  if (/^\d{4}$/.test(reopensOn)) {
    return dict.alerts.reopensAround.replace("{date}", reopensOn);
  }
  const [y, m, d] = reopensOn.split("-").map(Number);
  if (!y || !m || !d) {
    return dict.alerts.reopensOn.replace("{date}", reopensOn);
  }
  const utc = new Date(Date.UTC(y, m - 1, d, 12));
  const date = utc.toLocaleDateString(REOPEN_DATE_LOCALES[locale], {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  return dict.alerts.reopensOn.replace("{date}", date);
}

/**
 * Trip-planning notices — not a news blog. Closures and date watches that
 * visitors would otherwise discover too late (e.g. Teleférico rebuild).
 *
 * Closure copy rules (also in `.cursor/rules/before-you-go-alerts.mdc`):
 * - Set `closureStatus` + put known reopen in `reopensOn`
 * - `summary` = short reason only; reopen date belongs in `reopensOn`, not prose
 * - No `reopensOn` → one compact line (until further notice)
 */
export const EDITORIAL_ALERTS: readonly EditorialAlert[] = [
  {
    id: "teleferico-rebuild-2026",
    kind: "closure",
    closureStatus: "repair",
    until: "2028-03-01",
    reopensOn: "2028",
    href: { type: "event", id: "teleferico-puerto-plata-daily" },
    closesVenueSlugs: ["teleferico-puerto-plata"],
    exceptEventIds: ["teleferico-inicio-obras-2026-10-03"],
    title: {
      en: "Teleférico Puerto Plata is closed",
      es: "El Teleférico de Puerto Plata está cerrado",
      fr: "Le téléphérique de Puerto Plata est fermé",
    },
    summary: {
      en: "Gondola shut for rebuild since June 2024.",
      es: "Góndola cerrada por reconstrucción desde junio 2024.",
      fr: "Cabine fermée pour reconstruction depuis juin 2024.",
    },
  },
  {
    id: "iberostar-costa-dorada-refurb-2026",
    kind: "closure",
    closureStatus: "temporary",
    from: "2026-08-29",
    until: "2026-10-26",
    reopensOn: "2026-10-27",
    href: { type: "event", id: "iberostar-costa-dorada-day-pass" },
    closesVenueSlugs: ["iberostar-waves-costa-dorada"],
    title: {
      en: "Iberostar Costa Dorada day pass paused",
      es: "Day pass de Iberostar Costa Dorada en pausa",
      fr: "Day pass Iberostar Costa Dorada en pause",
    },
    summary: {
      en: "Hotel closed for refurbishment (30 Aug–26 Oct).",
      es: "Hotel cerrado por reformas (30 ago–26 oct).",
      fr: "Hôtel fermé pour rénovation (30 août–26 oct.).",
    },
  },
  {
    id: "zona-acapella-club-closed-2026-10",
    kind: "closure",
    closureStatus: "closed",
    from: "2026-10-02",
    citySlugs: ["puerto-plata"],
    href: { type: "venue", slug: "zona-acapella-club" },
    title: {
      en: "Zona Acapella Club is closed",
      es: "Zona Acapella Club está cerrado",
      fr: "Zona Acapella Club est fermé",
    },
    summary: {
      en: "Until further notice — check @acapella.pop.",
      es: "Hasta nuevo aviso — revisa @acapella.pop.",
      fr: "Jusqu’à nouvel ordre — vérifiez @acapella.pop.",
    },
  },
  {
    id: "atleticos-serie-final-g3-bonao-2026-10-04",
    kind: "watch",
    from: "2026-10-04",
    until: "2026-10-04",
    citySlugs: ["puerto-plata"],
    href: { type: "event", id: "atleticos-pp-vs-mineros-2026-10-03" },
    title: {
      en: "Atléticos resume Serie Final Game 3 in Bonao",
      es: "Atléticos reanudan Serie Final juego 3 en Bonao",
      fr: "Atléticos reprennent le match 3 de Serie Final à Bonao",
    },
    summary: {
      en: "Sunday 2 PM at Estadio Municipal de Bonao — Game 3 continues tied 3–3 in the bottom of the 9th. Not José Briceño today.",
      es: "Domingo 2 PM en el Estadio Municipal de Bonao — el juego 3 sigue 3–3 en la parte baja del 9. Hoy no es José Briceño.",
      fr: "Dimanche 14 h au Estadio Municipal de Bonao — le match 3 continue 3–3 en bas de 9e. Pas José Briceño aujourd’hui.",
    },
  },
  {
    id: "voyvoy-cabarete-closed-2026-10",
    kind: "closure",
    closureStatus: "temporary",
    from: "2026-09-16",
    until: "2026-10-08",
    reopensOn: "2026-10-09",
    citySlugs: ["cabarete"],
    href: { type: "venue", slug: "voyvoy-cabarete" },
    exceptEventIds: [
      "voyvoy-soft-reopening-sunset-2026-10-09",
      "voyvoy-soft-reopening-saturday-2026-10-10",
      "voyvoy-soft-reopening-sunday-2026-10-11",
      "voyvoy-dominican-night-flow-dance-2026-10-27",
      "voyvoy-halloween-session-2026-10-31",
    ],
    title: {
      en: "VOYVOY Cabarete is closed",
      es: "VOYVOY Cabarete está cerrado",
      fr: "VOYVOY Cabarete est fermé",
    },
    summary: {
      en: "Bayfront bar pause — soft reopen Fri–Sun Oct 9–11 (Sunset / Saturday / Sunday Sessions).",
      es: "Bar de la bahía en pausa — soft reopen vie–dom 9–11 oct (Sunset / Saturday / Sunday Sessions).",
      fr: "Bar front de baie en pause — soft reopen ven–dim 9–11 oct (Sunset / Saturday / Sunday Sessions).",
    },
  },
  {
    id: "gypsy-bowls-cabarete-remodel-2026-10",
    kind: "closure",
    closureStatus: "repair",
    from: "2026-10-04",
    until: "2026-10-14",
    reopensOn: "2026-10-15",
    citySlugs: ["cabarete"],
    href: { type: "venue", slug: "gypsy-bowls-cabarete" },
    exceptEventIds: ["gypsy-bowls-last-bowl-call-2026-10-03"],
    title: {
      en: "Gypsy Bowls Cabarete closed for remodel",
      es: "Gypsy Bowls Cabarete cerrado por remodelación",
      fr: "Gypsy Bowls Cabarete fermé pour remodelage",
    },
    summary: {
      en: "Patio bowls paused for a glow-up after Last Bowl Call.",
      es: "Bowls del patio pausados por un glow-up tras Last Bowl Call.",
      fr: "Bowls en patio en pause pour un glow-up après Last Bowl Call.",
    },
  },
  {
    id: "meclao-rooftop-renovation-2026-10",
    kind: "closure",
    closureStatus: "repair",
    from: "2026-10-20",
    until: "2026-10-28",
    reopensOn: "2026-10-29",
    citySlugs: ["puerto-plata"],
    href: { type: "venue", slug: "meclao-rooftop" },
    exceptEventIds: [
      "meclao-pre-reapertura-2026-10-29",
      "meclao-white-party-yona-ramz-2026-10-30",
      "meclao-blood-night-gaby-luna-2026-10-31",
    ],
    title: {
      en: "Mecla'o Rooftop closed for renovations",
      es: "Mecla'o Rooftop cerrado por renovaciones",
      fr: "Mecla'o Rooftop fermé pour rénovations",
    },
    summary: {
      en: "Live nights paused through Tue 28 Oct — pre-reopening Thu 29.",
      es: "Noches en vivo pausadas hasta el mar 28 oct — pre-reapertura jue 29.",
      fr: "Soirées live en pause jusqu’au mar. 28 oct. — pré-réouverture jeu. 29.",
    },
  },
  {
    id: "meclao-rooftop-reopen-2026-10-29",
    kind: "watch",
    from: "2026-10-28",
    until: "2026-10-31",
    citySlugs: ["puerto-plata"],
    href: { type: "venue", slug: "meclao-rooftop" },
    title: {
      en: "Mecla'o Rooftop reopens Thu 29 Oct",
      es: "Mecla'o Rooftop reabre jue 29 oct",
      fr: "Mecla'o Rooftop rouvre jeu. 29 oct.",
    },
    summary: {
      en: "Pre-reopening Thu · White Party Fri · Blood Night Sat.",
      es: "Pre-reapertura jue · White Party vie · Blood Night sáb.",
      fr: "Pré-réouverture jeu. · White Party ven. · Blood Night sam.",
    },
  },
  {
    // Farewell window — still open through 31 Dec; do not mark venue closed yet.
    id: "meclao-rooftop-closing-nye-2026",
    kind: "watch",
    until: "2026-12-31",
    citySlugs: ["puerto-plata"],
    href: { type: "venue", slug: "meclao-rooftop" },
    title: {
      en: "Mecla'o Rooftop closing after New Year’s",
      es: "Mecla'o Rooftop cierra después de Año Nuevo",
      fr: "Mecla'o Rooftop ferme après le Nouvel An",
    },
    summary: {
      en: "Open only through end of 2026 — last nights before farewell (@meclaorooftop).",
      es: "Abierto solo hasta fin de 2026 — últimas noches antes de la despedida (@meclaorooftop).",
      fr: "Ouvert seulement jusqu’à fin 2026 — dernières soirées avant l’adieu (@meclaorooftop).",
    },
  },
  {
    id: "meclao-rooftop-closed-2027",
    kind: "closure",
    closureStatus: "closed",
    from: "2027-01-01",
    citySlugs: ["puerto-plata"],
    href: { type: "venue", slug: "meclao-rooftop" },
    title: {
      en: "Mecla'o Rooftop is closed",
      es: "Mecla'o Rooftop está cerrado",
      fr: "Mecla'o Rooftop est fermé",
    },
    summary: {
      en: "Farewell after 9 years — check @meclaorooftop for any next chapter.",
      es: "Despedida tras 9 años — revisa @meclaorooftop por el próximo capítulo.",
      fr: "Adieu après 9 ans — vérifiez @meclaorooftop pour le prochain chapitre.",
    },
  },
  {
    id: "cabarete-boxing-open-sparring-pause-2026-10",
    kind: "watch",
    from: "2026-10-29",
    until: "2026-11-06",
    citySlugs: ["cabarete"],
    href: { type: "event", id: "cabarete-boxing-club-open-sparring-friday" },
    title: {
      en: "Boxing Club open sparring paused",
      es: "Sparring abierto del Boxing Club en pausa",
      fr: "Open sparring du Boxing Club en pause",
    },
    summary: {
      en: "Cancelled Fri 30 Oct & Fri 6 Nov — resumes Fri 13 Nov.",
      es: "Cancelado vie 30 oct y vie 6 nov — retoma vie 13 nov.",
      fr: "Annulé ven. 30 oct. et ven. 6 nov. — reprend ven. 13 nov.",
    },
  },
  {
    id: "end-blackouts-protest-cancelled-2026-11-05",
    kind: "watch",
    from: "2026-11-05",
    until: "2026-11-06",
    citySlugs: ["puerto-plata"],
    href: {
      type: "event",
      id: "end-blackouts-protest-plaza-independencia-2026-11-05",
    },
    title: {
      en: "End Blackouts protest cancelled",
      es: "Protesta Fin a los apagones cancelada",
      fr: "Manifestation Fin aux blackouts annulée",
    },
    summary: {
      en: "Thu 5 Nov 5:30 PM at Parque Central is off — organizers stamped CANCELADO.",
      es: "Jue 5 nov 5:30 PM en Parque Central está fuera — organizadores sellaron CANCELADO.",
      fr: "Jeu. 5 nov. 17 h 30 au Parque Central est annulé — les organisateurs ont tamponné CANCELADO.",
    },
  },
  {
    id: "sea-horse-saturday-market-coconuts-masters-surf-2026-11",
    kind: "watch",
    from: "2026-11-05",
    until: "2026-11-09",
    citySlugs: ["cabarete", "sosua"],
    href: {
      type: "event",
      id: "sea-horse-saturday-market-coconuts-2026-11-07",
    },
    title: {
      en: "Saturday Market at Coconuts this weekend",
      es: "Saturday Market en Coconuts este fin de semana",
      fr: "Saturday Market chez Coconuts ce week-end",
    },
    summary: {
      en: "7–9 Nov for Masters Surf Reunion 10 — not at Sea Horse Ranch.",
      es: "7–9 nov por Masters Surf Reunion 10 — no en Sea Horse Ranch.",
      fr: "7–9 nov pour Masters Surf Reunion 10 — pas à Sea Horse Ranch.",
    },
  },
  {
    id: "sea-horse-saturday-market-ranch-skip-2026-11-07",
    kind: "closure",
    closureStatus: "temporary",
    from: "2026-11-07",
    until: "2026-11-07",
    reopensOn: "2026-11-14",
    citySlugs: ["cabarete", "sosua"],
    href: { type: "event", id: "sea-horse-saturday-market" },
    exceptEventIds: ["sea-horse-saturday-market-coconuts-2026-11-07"],
    title: {
      en: "Sea Horse Saturday Market — not at the ranch Sat 7 Nov",
      es: "Sea Horse Saturday Market — no en el ranch sáb 7 nov",
      fr: "Sea Horse Saturday Market — pas au ranch sam. 7 nov",
    },
    summary: {
      en: "This Saturday only — market is at Coconuts / Playa Encuentro for Masters Surf.",
      es: "Solo este sábado — el mercado está en Coconuts / Playa Encuentro por Masters Surf.",
      fr: "Ce samedi seulement — le marché est chez Coconuts / Playa Encuentro pour Masters Surf.",
    },
  },
  {
    id: "ivan-garcia-teatro-mantenimiento-2026",
    kind: "closure",
    closureStatus: "repair",
    from: "2026-09-15",
    until: "2026-10-12",
    reopensOn: "2026-10-13",
    citySlugs: ["puerto-plata"],
    href: { type: "venue", slug: "ivan-garcia-teatro-escuela" },
    exceptEventIds: [
      "ivan-garcia-tierra-de-paso-2026-10-15",
      "ivan-garcia-eulogio-badia-2026-10-24",
      "ivan-garcia-cafe-opera-codigo-clown-2026-10-31",
    ],
    title: {
      en: "Sala Iván García closed for maintenance",
      es: "Sala Iván García cerrada por mantenimiento",
      fr: "Sala Iván García fermée pour entretien",
    },
    summary: {
      en: "Regular classes paused — billed shows may still run (e.g. Tierra de Paso Oct 15).",
      es: "Clases regulares en pausa — pueden haber funciones con cartel (p. ej. Tierra de Paso 15 oct).",
      fr: "Cours réguliers en pause — des spectacles à l’affiche peuvent avoir lieu (ex. Tierra de Paso 15 oct).",
    },
  },
  {
    id: "dr-jazz-festival-2026",
    kind: "coming",
    until: "2026-11-15",
    href: { type: "url", href: "https://www.drjazzfestival.com/" },
    title: {
      en: "DR Jazz Festival dates still TBA",
      es: "Fechas del DR Jazz Festival aún por confirmar",
      fr: "Dates du DR Jazz Festival encore à confirmer",
    },
    summary: {
      en: "Usually 3–4 nights in late October across Puerto Plata, Sosúa, and Cabarete. We’ll list each night when the official lineup drops.",
      es: "Suele ser 3–4 noches a finales de octubre en Puerto Plata, Sosúa y Cabarete. Publicaremos cada noche cuando salga la programación oficial.",
      fr: "En général 3–4 soirs fin octobre à Puerto Plata, Sosúa et Cabarete. Chaque soirée sera listée dès la programmation officielle.",
    },
  },
  {
    id: "anfiteatro-la-puntilla-renovation",
    kind: "watch",
    until: "2027-01-01",
    href: { type: "venue", slug: "anfiteatro-la-puntilla" },
    title: {
      en: "Anfiteatro La Puntilla — limited shows",
      es: "Anfiteatro La Puntilla — funciones limitadas",
      fr: "Anfiteatro La Puntilla — programmation limitée",
    },
    summary: {
      en: "The oceanfront bowl is under renovation. Confirm a listing here before you plan a night at La Puntilla.",
      es: "El bowl frente al mar está en renovación. Confirma un evento aquí antes de planear una noche en La Puntilla.",
      fr: "Le bowl face à l’Atlantique est en rénovation. Vérifiez une date ici avant de prévoir une soirée à La Puntilla.",
    },
  },
];

export function isAlertActive(
  alert: Pick<EditorialAlert, "from" | "until">,
  today: string,
): boolean {
  if (alert.from && today < alert.from) return false;
  if (alert.until && today > alert.until) return false;
  return true;
}

function activeClosureAlerts(today: string): readonly EditorialAlert[] {
  return EDITORIAL_ALERTS.filter(
    (alert) => alert.kind === "closure" && isAlertActive(alert, today),
  );
}

/** True when a home closure notice is currently pointing at this event. */
export function eventHasActiveClosureAlert(
  event: { id: string; venueSlug?: string },
  today: string,
): boolean {
  for (const alert of activeClosureAlerts(today)) {
    if (alert.exceptEventIds?.includes(event.id)) continue;
    if (alert.href.type === "event" && alert.href.id === event.id) return true;
    if (
      event.venueSlug &&
      (alert.closesVenueSlugs?.includes(event.venueSlug) ||
        (alert.href.type === "venue" && alert.href.slug === event.venueSlug))
    ) {
      return true;
    }
  }
  return false;
}

/** True when a home closure notice is currently pointing at this venue. */
export function venueHasActiveClosureAlert(slug: string, today: string): boolean {
  for (const alert of activeClosureAlerts(today)) {
    if (alert.href.type === "venue" && alert.href.slug === slug) return true;
    if (alert.closesVenueSlugs?.includes(slug)) return true;
  }
  return false;
}

/** Active editorial closure alert matching this event, if any. */
function matchingClosureAlertForEvent(
  event: { id: string; venueSlug?: string },
  today: string,
): EditorialAlert | undefined {
  for (const alert of activeClosureAlerts(today)) {
    if (alert.exceptEventIds?.includes(event.id)) continue;
    if (alert.href.type === "event" && alert.href.id === event.id) return alert;
    if (
      event.venueSlug &&
      (alert.closesVenueSlugs?.includes(event.venueSlug) ||
        (alert.href.type === "venue" && alert.href.slug === event.venueSlug))
    ) {
      return alert;
    }
  }
  return undefined;
}

/** Active editorial closure alert matching this venue, if any. */
function matchingClosureAlertForVenue(
  slug: string,
  today: string,
): EditorialAlert | undefined {
  for (const alert of activeClosureAlerts(today)) {
    if (alert.href.type === "venue" && alert.href.slug === slug) return alert;
    if (alert.closesVenueSlugs?.includes(slug)) return alert;
  }
  return undefined;
}

function withEditorialClosureFlags<
  T extends { temporarilyClosed?: boolean; permanentlyClosed?: boolean },
>(item: T, alert: EditorialAlert | undefined): T {
  if (!alert) return item;
  // Farewell / until-further-notice → permanent badge; repair + temp pause → temp.
  if (alert.closureStatus === "closed") {
    return { ...item, permanentlyClosed: true };
  }
  return { ...item, temporarilyClosed: true };
}

/** Mark the event closed while its editorial maintenance window is live. */
export function applyActiveEditorialClosure<
  T extends {
    id: string;
    venueSlug?: string;
    temporarilyClosed?: boolean;
    permanentlyClosed?: boolean;
  },
>(event: T, today: string): T {
  if (event.temporarilyClosed || event.permanentlyClosed) return event;
  return withEditorialClosureFlags(
    event,
    matchingClosureAlertForEvent(event, today),
  );
}

/** Mark the venue closed while its editorial maintenance window is live. */
export function applyActiveEditorialClosureToVenue<
  T extends {
    slug: string;
    temporarilyClosed?: boolean;
    permanentlyClosed?: boolean;
  },
>(venue: T, today: string): T {
  if (venue.temporarilyClosed || venue.permanentlyClosed) return venue;
  return withEditorialClosureFlags(
    venue,
    matchingClosureAlertForVenue(venue.slug, today),
  );
}

function alertMatchesCity(
  alert: Pick<EditorialAlert, "citySlugs">,
  citySlug: CitySlug | null,
): boolean {
  if (!citySlug || !alert.citySlugs?.length) return true;
  return alert.citySlugs.includes(citySlug);
}

export function resolveAlertHref(href: AlertHref, locale: Locale): string {
  if (href.type === "event") return eventDetailPath(locale, href.id);
  if (href.type === "venue") return venueDetailPath(locale, href.slug);
  return href.href;
}

function editorialCoveredSlugs(): Set<string> {
  const slugs = new Set<string>();
  for (const alert of EDITORIAL_ALERTS) {
    if (alert.href.type === "venue") slugs.add(alert.href.slug);
    for (const slug of alert.closesVenueSlugs ?? []) slugs.add(slug);
  }
  return slugs;
}

function autoClosureAlerts(
  venues: Venue[],
  locale: Locale,
  dict: Dictionary,
  citySlug: CitySlug | null,
  covered: Set<string>,
): HomeAlert[] {
  const out: HomeAlert[] = [];
  for (const venue of venues) {
    if (!venue.temporarilyClosed) continue;
    if (!FEATURED_SLUGS.has(venue.slug)) continue;
    if (covered.has(venue.slug)) continue;
    if (citySlug && !venueMatchesCity(venue, citySlug)) continue;
    out.push({
      id: `auto-closed-${venue.slug}`,
      kind: "closure",
      closureStatus: "temporary",
      href: venueDetailPath(locale, venue.slug),
      external: false,
      title: venue.name,
      summary: dict.alerts.closedNotice,
    });
  }
  return out;
}

function compareHomeAlerts(a: HomeAlert, b: HomeAlert, today: string): number {
  return alertSortRank(a, today) - alertSortRank(b, today);
}

export interface GetHomeAlertsOptions {
  locale: Locale;
  dict: Dictionary;
  venues?: Venue[];
  citySlug?: CitySlug | null;
  now?: Date;
  limit?: number;
}

/** Active notices for the home strip, closures first, capped. */
export function getHomeAlerts(options: GetHomeAlertsOptions): HomeAlert[] {
  const {
    locale,
    dict,
    venues = [],
    citySlug = null,
    now = new Date(),
    limit = HOME_ALERTS_LIMIT,
  } = options;
  const today = localDateISO(now);
  const covered = editorialCoveredSlugs();

  const editorial: HomeAlert[] = [];
  for (const alert of EDITORIAL_ALERTS) {
    if (!isAlertActive(alert, today)) continue;
    if (!alertMatchesCity(alert, citySlug)) continue;
    editorial.push({
      id: alert.id,
      kind: alert.kind,
      until: alert.until,
      closureStatus: alert.closureStatus,
      reopensLabel: alert.reopensOn
        ? formatAlertReopensOn(alert.reopensOn, locale, dict)
        : undefined,
      href: resolveAlertHref(alert.href, locale),
      external: alert.href.type === "url",
      title: alert.title[locale],
      summary: alert.summary[locale],
    });
  }

  const auto = autoClosureAlerts(venues, locale, dict, citySlug, covered);
  const merged = [...editorial, ...auto].sort((a, b) =>
    compareHomeAlerts(a, b, today),
  );

  return merged.slice(0, limit);
}
