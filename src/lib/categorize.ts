import type { Event, EventCategory } from "./types";
import { CATEGORY_IDS } from "./categories";

/** Plain string = weight 1. Strong terms use weight 2+ so one hit unlocks a secondary. */
type Keyword = string | { term: string; weight: number };

type KeywordMap = Record<EventCategory, Keyword[]>;

const KEYWORDS: KeywordMap = {
  sports: [
    { term: "kitesurf", weight: 2 },
    { term: "kite surf", weight: 2 },
    { term: "windsurf", weight: 2 },
    { term: "beach volleyball", weight: 2 },
    { term: "volleyball", weight: 2 },
    { term: "voleibol", weight: 2 },
    { term: "triathlon", weight: 2 },
    { term: "triatlón", weight: 2 },
    { term: "marathon", weight: 2 },
    { term: "maratón", weight: 2 },
    { term: "fun run", weight: 2 },
    { term: "5k", weight: 2 },
    { term: "10k", weight: 2 },
    { term: "crossfit", weight: 2 },
    { term: "karting", weight: 2 },
    { term: "go-kart", weight: 2 },
    { term: "gokart", weight: 2 },
    { term: "go kart", weight: 2 },
    // Do not keyword "grand prix" — North Coast has Grand Prix Smart Shop (bar),
    // and Fun City’s go-kart track is already covered by karting / go-kart terms.
    { term: "motorsport", weight: 2 },
    { term: "softball", weight: 2 },
    { term: "softbol", weight: 2 },
    { term: "basketball", weight: 2 },
    { term: "baloncesto", weight: 2 },
    { term: "baseball", weight: 2 },
    { term: "béisbol", weight: 2 },
    { term: "beisbol", weight: 2 },
    { term: "tournament", weight: 2 },
    { term: "torneo", weight: 2 },
    { term: "bodyboard", weight: 2 },
    "sport",
    "deporte",
    "fútbol",
    "futbol",
    "soccer",
    "football",
    "kite",
    "surf",
    "carrera",
    "liga",
    "pickup",
    "paddle",
    "sup",
    "tennis",
    "tenis",
    "gym",
    "cycling",
    "ciclismo",
    "race",
  ],
  music: [
    { term: "live music", weight: 2 },
    { term: "música en vivo", weight: 2 },
    { term: "musica en vivo", weight: 2 },
    { term: "musique live", weight: 2 },
    { term: "live band", weight: 2 },
    { term: "live bands", weight: 2 },
    { term: "latin band", weight: 2 },
    { term: "latin music", weight: 2 },
    { term: "live session", weight: 2 },
    { term: "open jam", weight: 2 },
    { term: "open mic", weight: 2 },
    { term: "micrófono abierto", weight: 2 },
    { term: "karaoke", weight: 2 },
    { term: "karaoké", weight: 2 },
    { term: "dj", weight: 2 },
    { term: "djs", weight: 2 },
    { term: "merengue", weight: 2 },
    { term: "bachata", weight: 2 },
    { term: "salsa", weight: 2 },
    { term: "reggaeton", weight: 2 },
    { term: "reggae", weight: 2 },
    { term: "dembow", weight: 2 },
    // Genre phrases only — bare típico/typique collides with “typical”
    // adjectives (Horarios típicos, Budget typique, Créneaux typiques).
    { term: "música típica", weight: 2 },
    { term: "musica tipica", weight: 2 },
    { term: "musique typique", weight: 2 },
    { term: "live típico", weight: 2 },
    { term: "live tipico", weight: 2 },
    { term: "típico live", weight: 2 },
    { term: "tipico live", weight: 2 },
    { term: "accordion típico", weight: 2 },
    { term: "acordeón típico", weight: 2 },
    { term: "acordeon tipico", weight: 2 },
    { term: "domingo típico", weight: 2 },
    { term: "domingo tipico", weight: 2 },
    { term: "grupo típico", weight: 2 },
    { term: "grupo tipico", weight: 2 },
    { term: "perico ripiao", weight: 2 },
    { term: "acoustic", weight: 2 },
    { term: "acústico", weight: 2 },
    "music",
    "música",
    "musica",
    "musique",
    "band",
    "banda",
    "jam",
  ],
  concert: [
    { term: "concert", weight: 2 },
    { term: "concierto", weight: 2 },
    { term: "headliner", weight: 2 },
    { term: "opening act", weight: 2 },
    { term: "live show", weight: 2 },
    { term: "world tour", weight: 2 },
    { term: "on tour", weight: 2 },
    { term: "concert tour", weight: 2 },
    "gira",
    "artista",
    "singer",
    "cantante",
  ],
  parties: [
    { term: "nightclub", weight: 2 },
    { term: "club night", weight: 2 },
    { term: "pool party", weight: 2 },
    { term: "beach party", weight: 2 },
    { term: "ladies night", weight: 2 },
    { term: "afterparty", weight: 2 },
    { term: "club scene", weight: 2 },
    { term: "disco night", weight: 2 },
    { term: "disco party", weight: 2 },
    // Weight 1: venue names (Disco Club, Luna Disco) and atmosphere
    // copy ("nightlife runs later") must not unlock Parties alone.
    "nightlife",
    "disco",
    "party",
    "fiesta",
  ],
  halloween: [
    { term: "halloween", weight: 2 },
    { term: "hallowe'en", weight: 2 },
    { term: "trick or treat", weight: 2 },
    { term: "trick-or-treat", weight: 2 },
    { term: "costume contest", weight: 2 },
    { term: "concurso de disfraces", weight: 2 },
    { term: "concours de costumes", weight: 2 },
    { term: "haunted house", weight: 2 },
    { term: "casa embrujada", weight: 2 },
    { term: "noche de terror", weight: 2 },
    { term: "paradise in hell", weight: 2 },
    { term: "catrina", weight: 2 },
    { term: "catrinas", weight: 2 },
    // Do not keyword-match “código clown” — disambiguation copy on other Iván García
    // bills (and FENATE) named that Oct 31 show and falsely unlocked Halloween.
    // The Café Ópera seed already sets category: halloween explicitly.
    "spooky",
    "disfraz",
    "disfraces",
  ],
  christmas: [
    { term: "christmas", weight: 2 },
    { term: "navidad", weight: 2 },
    { term: "navideña", weight: 2 },
    { term: "navideñas", weight: 2 },
    { term: "navideño", weight: 2 },
    { term: "noël", weight: 2 },
    { term: "noel", weight: 2 },
    { term: "xmas", weight: 2 },
    { term: "reyes magos", weight: 2 },
    { term: "three kings", weight: 2 },
    { term: "luces navideñas", weight: 2 },
    { term: "christmas market", weight: 2 },
    { term: "mercado navideño", weight: 2 },
    { term: "arbre de noël", weight: 2 },
    // Avoid bare “santa” — matches Santa Fe / Santa Maria venue copy.
    { term: "santa claus", weight: 2 },
    { term: "papá noel", weight: 2 },
    { term: "papa noel", weight: 2 },
    { term: "père noël", weight: 2 },
    // New Year / NYE sits on the same seasonal Christmas hub (through Reyes).
    { term: "new year's eve", weight: 2 },
    { term: "new years eve", weight: 2 },
    { term: "new year", weight: 2 },
    { term: "nye", weight: 2 },
    { term: "año nuevo", weight: 2 },
    { term: "ano nuevo", weight: 2 },
    { term: "nouvel an", weight: 2 },
    { term: "réveillon", weight: 2 },
    { term: "reveillon", weight: 2 },
  ],
  "food-drinks": [
    { term: "cocktail", weight: 2 },
    { term: "cóctel", weight: 2 },
    { term: "brunch", weight: 2 },
    { term: "tasting", weight: 2 },
    { term: "degustación", weight: 2 },
    { term: "dégustation", weight: 2 },
    { term: "food truck", weight: 2 },
    { term: "restaurant week", weight: 2 },
    { term: "culinary", weight: 2 },
    { term: "gastronom", weight: 2 },
    { term: "open bar", weight: 2 },
    { term: "dinner", weight: 2 },
    { term: "cena", weight: 2 },
    { term: "dîner", weight: 2 },
    { term: "bbq", weight: 2 },
    { term: "barbecue", weight: 2 },
    { term: "barbeque", weight: 2 },
    { term: "food park", weight: 2 },
    { term: "foodpark", weight: 2 },
    { term: "street food", weight: 2 },
    "food",
    "comida",
    "drink",
    "bebida",
    "wine",
    "vino",
    "beer",
    "bière",
    "cerveza",
    "rum",
    "ron",
    "rhum",
    { term: "charcuterie", weight: 2 },
    { term: "bocadillo", weight: 2 },
    { term: "bocadillos", weight: 2 },
  ],
  festivals: [
    { term: "festival", weight: 2 },
    { term: "feria", weight: 2 },
    { term: "fiesta patronal", weight: 2 },
    { term: "fiestas tradicionales", weight: 2 },
    { term: "fiesta tradicional", weight: 2 },
    { term: "patron-saint fiesta", weight: 2 },
    { term: "fête patronale", weight: 2 },
    { term: "summer fest", weight: 2 },
    { term: "cultural fest", weight: 2 },
    // Weight 1: museums often mention carnival history without being a festival
    "carnival",
    "carnaval",
  ],
  dance: [
    { term: "social dancing", weight: 2 },
    { term: "dance floor", weight: 2 },
    { term: "piste de danse", weight: 2 },
    { term: "dance social", weight: 2 },
    { term: "salsa social", weight: 2 },
    { term: "salsa night", weight: 2 },
    { term: "salsa class", weight: 2 },
    { term: "bachata class", weight: 2 },
    { term: "clase de baile", weight: 2 },
    { term: "latin dance", weight: 2 },
    { term: "zumba", weight: 2 },
    { term: "kizomba", weight: 2 },
    { term: "dancing", weight: 2 },
    { term: "salsa", weight: 2 },
    { term: "danse", weight: 2 },
    "dance",
    "baile",
  ],
  "health-wellness": [
    { term: "yoga", weight: 2 },
    { term: "wellness", weight: 2 },
    { term: "bienestar", weight: 2 },
    { term: "meditation", weight: 2 },
    { term: "meditación", weight: 2 },
    { term: "breathwork", weight: 2 },
    { term: "pilates", weight: 2 },
    { term: "mindfulness", weight: 2 },
    { term: "sound healing", weight: 2 },
    { term: "fitness", weight: 2 },
    { term: "exercise", weight: 2 },
    { term: "ejercicio", weight: 2 },
    { term: "cardio", weight: 2 },
    { term: "workout", weight: 2 },
    "retreat",
    "retiro",
    "healing",
    "spa",
  ],
  performances: [
    { term: "open mic", weight: 2 },
    { term: "micrófono abierto", weight: 2 },
    { term: "stand-up", weight: 2 },
    { term: "standup", weight: 2 },
    { term: "talent show", weight: 2 },
    { term: "magic show", weight: 2 },
    { term: "theater", weight: 2 },
    { term: "teatro", weight: 2 },
    { term: "théâtre", weight: 2 },
    { term: "comedy", weight: 2 },
    { term: "comedia", weight: 2 },
    { term: "poetry", weight: 2 },
    { term: "poesía", weight: 2 },
    { term: "poésie", weight: 2 },
    { term: "circus", weight: 2 },
    { term: "circo", weight: 2 },
    "performance",
    "espectáculo",
  ],
  business: [
    { term: "networking", weight: 2 },
    { term: "startup", weight: 2 },
    { term: "emprendimiento", weight: 2 },
    { term: "conference", weight: 2 },
    { term: "conferencia", weight: 2 },
    { term: "workshop", weight: 2 },
    { term: "taller", weight: 2 },
    { term: "atelier", weight: 2 },
    { term: "seminar", weight: 2 },
    { term: "seminario", weight: 2 },
    { term: "coworking", weight: 2 },
    { term: "entrepreneur", weight: 2 },
    { term: "webinar", weight: 2 },
    // Vocational / skills training (INFOTEP). Do not add bare
    // "course"/"curso"/"cours" — those collide with races, dance classes, golf.
    { term: "infotep", weight: 2 },
    { term: "vocational", weight: 2 },
    { term: "vocacional", weight: 2 },
    { term: "capacitación", weight: 2 },
    { term: "capacitacion", weight: 2 },
    { term: "formación profesional", weight: 2 },
    { term: "formacion profesional", weight: 2 },
    { term: "formation professionnelle", weight: 2 },
    // Trade / B2B fairs — bare "business"/"negocio" stay weight 1 so casual
    // mentions do not unlock Business as a secondary alone.
    { term: "business fair", weight: 2 },
    { term: "business rounds", weight: 2 },
    { term: "trade fair", weight: 2 },
    { term: "trade show", weight: 2 },
    { term: "feria de negocios", weight: 2 },
    { term: "rueda de negocios", weight: 2 },
    { term: "ruedas de negocios", weight: 2 },
    { term: "salon professionnel", weight: 2 },
    { term: "rendez-vous d'affaires", weight: 2 },
    { term: "b2b", weight: 2 },
    { term: "congreso", weight: 2 },
    "business",
    "negocio",
    "affaires",
    "meetup",
    "pitch",
  ],
  culture: [
    { term: "museum", weight: 2 },
    { term: "museo", weight: 2 },
    { term: "heritage", weight: 2 },
    { term: "patrimonio", weight: 2 },
    { term: "fortress", weight: 2 },
    { term: "fortaleza", weight: 2 },
    { term: "art gallery", weight: 2 },
    { term: "galería", weight: 2 },
    { term: "exhibition", weight: 2 },
    { term: "exposición", weight: 2 },
    { term: "craft fair", weight: 2 },
    { term: "artesanal", weight: 2 },
    { term: "historic center", weight: 2 },
    { term: "centro histórico", weight: 2 },
    { term: "centro historico", weight: 2 },
    { term: "grecialandia", weight: 2 },
    { term: "residencia grecia", weight: 2 },
    { term: "culturel", weight: 2 },
    { term: "culturelle", weight: 2 },
    "culture",
    "cultura",
    "cultural",
    "history",
    "historia",
    "historic",
    "histórico",
    "colonial",
    "architecture",
    "arquitectura",
    "amber",
    "ámbar",
  ],
  adventure: [
    { term: "adventure", weight: 2 },
    { term: "aventura", weight: 2 },
    { term: "excursion", weight: 2 },
    { term: "excursión", weight: 2 },
    { term: "boat trip", weight: 2 },
    { term: "boat tour", weight: 2 },
    { term: "catamaran", weight: 2 },
    { term: "catamarán", weight: 2 },
    { term: "snorkeling", weight: 2 },
    { term: "snorkel", weight: 2 },
    { term: "waterfall", weight: 2 },
    { term: "cascada", weight: 2 },
    { term: "charco", weight: 2 },
    { term: "cable car", weight: 2 },
    { term: "teleférico", weight: 2 },
    { term: "teleferico", weight: 2 },
    { term: "zip line", weight: 2 },
    { term: "zipline", weight: 2 },
    // Phrase only — bare "canopy" hits “kite canopy street” / patio copy.
    { term: "canopy tour", weight: 2 },
    { term: "canopy zip", weight: 2 },
    { term: "island trip", weight: 2 },
    { term: "sandbar", weight: 2 },
    // Landmark names — primary ingest only; secondaries skip these (see ADVENTURE_LANDMARK_TERMS).
    { term: "ocean world", weight: 2 },
    { term: "monkeyland", weight: 2 },
    { term: "safari truck", weight: 2 },
    { term: "go-kart", weight: 2 },
    { term: "gokart", weight: 2 },
    { term: "go kart", weight: 2 },
    "lancha",
    "hike",
    "caminata",
    "trek",
    "safari",
    "cayo",
    "dolphin",
    "delfín",
    "tour",
    "monkey",
  ],
};

/** Primary category always implies these secondaries when present. */
const CATEGORY_AFFINITIES: Partial<Record<EventCategory, EventCategory[]>> = {
  concert: ["music", "performances"],
};

/**
 * Soft cap: primary + this many secondaries (hard limit in
 * {@link resolveSecondaryCategories}). Prefer the two strongest hubs.
 */
export const MAX_SECONDARY_CATEGORIES = 2;

/**
 * Club / stage primaries — Adventure / Food & Drinks only when copy shows a
 * real outing or food-led bill (not amenity “cocktails” / “pay for food”).
 * Includes performances (karaoke, open mic) — same amenity false positives.
 */
const NIGHTLIFE_PRIMARIES = new Set<EventCategory>([
  "parties",
  "halloween",
  "christmas",
  "music",
  "concert",
  "dance",
  "performances",
]);

/**
 * Bare “adventure” / “aventura” alone (band nights, themed editions) do not
 * prove an outing. Landmarks stay skipped so “near Ocean World” does not count.
 */
const BARE_ADVENTURE_LABEL_TERMS = new Set(["adventure", "aventura"]);

/**
 * Secondaries that keyword inference must never add for a given primary.
 * Adventure tours (boats, snorkel, hikes) stay off Sports unless explicitly tagged.
 */
const CATEGORY_INFERENCE_BLOCKS: Partial<
  Record<EventCategory, EventCategory[]>
> = {
  /**
   * Tours mention lunch / open bar / a restaurant as amenities.
   * Keep Food & Drinks for dining-first listings, or explicit tags
   * (day-pass buffets, etc.).
   */
  adventure: ["sports", "food-drinks", "parties"],
  /**
   * Club / lounge nights: “Aventura” (band / themed edition) and same-night
   * disambiguation copy must not unlock scuba-tour Adventure. Explicit
   * Adventure on these primaries still needs {@link hasAdventureOutingSignal}
   * (e.g. trolley city tour). Game nights with “tournament” stay off Sports.
   */
  parties: ["sports", "adventure", "food-drinks"],
  halloween: ["sports", "adventure", "food-drinks"],
  christmas: ["sports", "adventure"],
  /**
   * Live music / concerts that name a venue like Grand Prix Smart Shop must not
   * pick up Sports from motorsport-ish wording in the copy. Band-name
   * “Aventura” nights stay off Adventure without an outing signal.
   * Cocktail / BBQ / “pay for food and drinks” amenity copy stays off Food & Drinks.
   */
  concert: ["sports", "adventure", "food-drinks"],
  music: ["sports", "adventure", "food-drinks"],
  /** Dance classes / socials: “kite canopy street” etc. stay off Adventure. */
  dance: ["adventure", "food-drinks"],
  /**
   * Karaoke / open-mic copy often names a disco venue or says “nightlife”
   * without being a club party. Keep Parties for explicit tags or stronger hits.
   * Same for Food & Drinks — mic nights are not dining listings.
   * Stage dialogue (“estado bienestar”, “sentirme bien”) must not unlock Wellness.
   */
  performances: ["parties", "food-drinks", "health-wellness"],
  /**
   * Sports-bar / watch-party copy (“drinks and food”, TVs) is not a dining listing.
   */
  sports: ["food-drinks"],
  /**
   * B2B / trade events often say “adventure tourism” without being an outing —
   * keep Adventure for activities attendees actually go on.
   */
  business: ["adventure"],
  /**
   * Restaurant listings often mention house bands or “live music nights” as
   * atmosphere. Keep Music for billed music-first nights.
   */
  "food-drinks": ["music"],
  /**
   * Plaza / museum / crafts-fair Culture listings often mention ambient music
   * or “pop-up concerts” without being a ticketed Concert hub night. Keep
   * Concert / Music for billed stage nights or explicit tags.
   */
  culture: ["concert", "music"],
};

function keywordWeight(keyword: Keyword): { term: string; weight: number } {
  return typeof keyword === "string"
    ? { term: keyword, weight: 1 }
    : keyword;
}

/** Stem prefixes that should match inside longer words (e.g. gastronom → gastronómica). */
const STEM_PREFIXES = new Set(["gastronom"]);

/** EN/ES/FR cues used in “not Friday karaoke / ni … Halloween” disambiguation. */
const KEYWORD_NEGATION_CUE_RE = /\b(?:not|nor|no\s+es|pas|ni)\b/iu;

/** Clause slice ending at `index` (sentence / dash / semicolon boundaries). */
function clauseBefore(haystack: string, index: number): string {
  const before = haystack.slice(0, index);
  let start = 0;
  for (const boundary of [".", "!", "?", "—", "–", ";", "\n"] as const) {
    const at = before.lastIndexOf(boundary);
    if (at >= start) start = at + 1;
  }
  return before.slice(start);
}

/** True when a keyword hit sits after a not/nor/no es/pas/ni cue in the same clause. */
function isNegatedKeywordAt(haystack: string, matchIndex: number): boolean {
  return KEYWORD_NEGATION_CUE_RE.test(clauseBefore(haystack, matchIndex).slice(-120));
}

/**
 * Phrase match, or token match with word boundaries (avoids spa→Spanish, tour→tourist).
 * Allows a simple trailing -s / -es plural on single-token terms.
 * Skips hits inside “not / no es / pas / ni …” disambiguation spans (all hubs).
 */
function textIncludesKeyword(haystack: string, term: string): boolean {
  const needle = term.toLowerCase();
  if (needle.includes(" ") || STEM_PREFIXES.has(needle)) {
    let from = 0;
    while (from <= haystack.length) {
      const at = haystack.indexOf(needle, from);
      if (at < 0) return false;
      if (!isNegatedKeywordAt(haystack, at)) return true;
      from = at + needle.length;
    }
    return false;
  }
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(
    `(^|[^\\p{L}\\p{N}])(${escaped}(?:e?s)?)(?=[^\\p{L}\\p{N}]|$)`,
    "giu",
  );
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(haystack)) !== null) {
    const termStart = match.index + match[1].length;
    if (!isNegatedKeywordAt(haystack, termStart)) return true;
  }
  return false;
}

/**
 * Park names that classify an unlabeled outing as Adventure, but must not
 * unlock Adventure as a secondary — neighbors say “near Ocean World” without
 * being the ticketed park visit.
 */
const ADVENTURE_LANDMARK_TERMS = new Set(["ocean world", "monkeyland"]);

/** True when text has an outing signal beyond the bare adventure/aventura label. */
export function hasAdventureOutingSignal(text: string): boolean {
  const outingKeywords = KEYWORDS.adventure.filter((keyword) => {
    const { term } = keywordWeight(keyword);
    return (
      !BARE_ADVENTURE_LABEL_TERMS.has(term) &&
      !ADVENTURE_LANDMARK_TERMS.has(term)
    );
  });
  return scoreCategory(text, outingKeywords) >= 1;
}

/**
 * Food-led signals that may keep Food & Drinks on a nightlife / sports primary
 * (food market DJ, brunch bill). Cocktail / BBQ / “food and drinks” amenities
 * alone do not count — those are bar service, not a dining listing.
 * Screenings and TV watch parties never keep Food & Drinks (even at a food market).
 */
const NIGHTLIFE_DINING_KEEP_KEYWORDS: Keyword[] = [
  { term: "food market", weight: 2 },
  { term: "food park", weight: 2 },
  { term: "foodpark", weight: 2 },
  { term: "food truck", weight: 2 },
  { term: "restaurant week", weight: 2 },
  { term: "brunch", weight: 2 },
  { term: "tasting", weight: 2 },
  { term: "degustación", weight: 2 },
  { term: "dégustation", weight: 2 },
  { term: "culinary", weight: 2 },
  { term: "gastronom", weight: 2 },
  { term: "street food", weight: 2 },
  { term: "charcuterie", weight: 2 },
  { term: "bocadillo", weight: 2 },
  { term: "bocadillos", weight: 2 },
];

/** Movie / TV / stadium-watch copy — not a Food & Drinks listing. */
export function isScreeningOrWatchParty(text: string): boolean {
  return /\b(?:movie|cine|cinema|screening|film|pel[ií]cula|watch party|game day|lidom|nfl|nba|mlb|formula\s*1|\bf1\b|world cup|mundial|sports?\s+bar|on the tvs?|en las tvs?|big-?screen|pantalla|transylvania)\b/i.test(
    text,
  );
}

/** Title/venue identity terms — not description disambiguation (“not Toscana Nightclub”). */
const NIGHTCLUB_IDENTITY_TERMS = [
  "night club",
  "nightclub",
  "discoteca",
  "disco club",
  "disco bar",
  "club nocturno",
  "disco",
] as const;

/**
 * Club / disco bills — a Food Park address is the building, not a dining listing.
 * Uses title + venue only so “not … Nightclub” disambiguation copy cannot match.
 */
export function isNightclubBill(parts: {
  title: string;
  venue?: string;
}): boolean {
  const lower = `${parts.title} ${parts.venue ?? ""}`.toLowerCase();
  return NIGHTCLUB_IDENTITY_TERMS.some((term) =>
    textIncludesKeyword(lower, term),
  );
}

/** True when nightlife/sports copy is food-led enough to keep a Food & Drinks tag. */
export function hasNightlifeDiningKeepSignal(
  text: string,
  identity?: { title: string; venue?: string },
): boolean {
  if (isScreeningOrWatchParty(text)) return false;
  if (identity && isNightclubBill(identity)) return false;
  return scoreCategory(text, NIGHTLIFE_DINING_KEEP_KEYWORDS) >= 2;
}

function scoreCategory(
  text: string,
  keywords: Keyword[],
  skipTerms?: ReadonlySet<string>,
): number {
  const lower = text.toLowerCase();
  return keywords.reduce((score, keyword) => {
    const { term, weight } = keywordWeight(keyword);
    if (skipTerms?.has(term)) return score;
    return score + (textIncludesKeyword(lower, term) ? weight : 0);
  }, 0);
}

function categoryScores(
  text: string,
  options?: { skipAdventureLandmarks?: boolean },
): Map<EventCategory, number> {
  const skipAdventure = options?.skipAdventureLandmarks
    ? ADVENTURE_LANDMARK_TERMS
    : undefined;
  const scores = new Map<EventCategory, number>();
  for (const id of CATEGORY_IDS) {
    scores.set(
      id as EventCategory,
      scoreCategory(
        text,
        KEYWORDS[id as EventCategory],
        id === "adventure" ? skipAdventure : undefined,
      ),
    );
  }
  return scores;
}

export function inferCategory(
  text: string,
  hint?: EventCategory,
): EventCategory {
  if (hint) {
    const hintScore = scoreCategory(text, KEYWORDS[hint]);
    if (hintScore >= 1) return hint;
  }

  let best: EventCategory = hint ?? "music";
  let bestScore = 0;

  for (const id of CATEGORY_IDS) {
    const score = scoreCategory(text, KEYWORDS[id as EventCategory]);
    if (score > bestScore) {
      bestScore = score;
      best = id as EventCategory;
    }
  }

  return best;
}

/** Primary plus any explicit or inferred secondary categories. */
export function getEventCategoryList(event: {
  category: EventCategory;
  categories?: EventCategory[];
}): EventCategory[] {
  const secondary =
    event.categories?.filter((category) => category !== event.category) ?? [];
  return [event.category, ...secondary];
}

/**
 * Keyword-based secondaries.
 * Strong keywords (weight 2+) unlock a category alone; weak terms need minScore 2 total.
 */
export function inferSecondaryCategories(
  text: string,
  primary: EventCategory,
  minScore = 2,
): EventCategory[] {
  const blocked = new Set(CATEGORY_INFERENCE_BLOCKS[primary] ?? []);
  const scores = categoryScores(text, { skipAdventureLandmarks: true });
  // Trade-fair copy that unlocks Business must not also unlock Adventure from
  // industry phrases like “adventure tourism” / “turismo de aventura”.
  if (
    primary === "business" ||
    (scores.get("business") ?? 0) >= minScore
  ) {
    blocked.add("adventure");
  }
  const fromKeywords = CATEGORY_IDS.filter((id) => {
    const category = id as EventCategory;
    if (category === primary || blocked.has(category)) return false;
    return (scores.get(category) ?? 0) >= minScore;
  }) as EventCategory[];

  const fromAffinity = (CATEGORY_AFFINITIES[primary] ?? []).filter(
    (category) => category !== primary && !blocked.has(category),
  );

  return [...new Set([...fromAffinity, ...fromKeywords])];
}

/**
 * Merge curated tags with keyword/affinity inference.
 * Caps at {@link MAX_SECONDARY_CATEGORIES}. Drops nightlife→Adventure tags
 * that lack an outing signal (band-name “Aventura”, AI misfires).
 */
export function resolveSecondaryCategories(event: {
  title: string;
  description: string;
  venue?: string;
  category: EventCategory;
  categories?: EventCategory[];
}): EventCategory[] {
  const text = `${event.title} ${event.description}`;
  const identity = { title: event.title, venue: event.venue };
  let explicit = [
    ...new Set(
      event.categories?.filter((category) => category !== event.category) ?? [],
    ),
  ];

  if (
    NIGHTLIFE_PRIMARIES.has(event.category) &&
    explicit.includes("adventure") &&
    !hasAdventureOutingSignal(text)
  ) {
    explicit = explicit.filter((category) => category !== "adventure");
  }

  const stripFoodAmenity =
    explicit.includes("food-drinks") &&
    !hasNightlifeDiningKeepSignal(text, identity) &&
    (NIGHTLIFE_PRIMARIES.has(event.category) ||
      event.category === "sports" ||
      isNightclubBill(identity) ||
      // Culture/festival screenings that only mention stall food
      isScreeningOrWatchParty(text));
  if (stripFoodAmenity) {
    explicit = explicit.filter((category) => category !== "food-drinks");
  }

  explicit = explicit.slice(0, MAX_SECONDARY_CATEGORIES);

  const inferred = inferSecondaryCategories(text, event.category).filter(
    (category) => !explicit.includes(category),
  );
  const inferredSlots = Math.max(0, MAX_SECONDARY_CATEGORIES - explicit.length);
  return [...explicit, ...inferred.slice(0, inferredSlots)];
}

function isKnownEventCategory(value: string): value is EventCategory {
  return (CATEGORY_IDS as string[]).includes(value);
}

/**
 * Coerce a primary category that is missing from the nav taxonomy (e.g. legacy
 * "family" seeds) onto a known id so hubs, filters, and breadcrumb labels work.
 */
export function coerceEventCategory(event: {
  title: string;
  description: string;
  category: string;
  categories?: string[];
}): EventCategory {
  if (isKnownEventCategory(event.category)) return event.category;
  const fromSecondary = event.categories?.find(isKnownEventCategory);
  if (fromSecondary) return fromSecondary;
  return inferCategory(`${event.title} ${event.description}`);
}

/** Fill secondary categories when omitted; merges curated tags with inference. */
export function withResolvedCategories<T extends Event>(event: T): T {
  const category = coerceEventCategory(event);
  const knownSecondary =
    event.categories?.filter(
      (value): value is EventCategory =>
        isKnownEventCategory(value) && value !== category,
    ) ?? [];

  const unchanged =
    category === event.category &&
    knownSecondary.length === (event.categories?.length ?? 0) &&
    knownSecondary.every((value, index) => value === event.categories?.[index]);

  const base = unchanged
    ? event
    : ({ ...event, category, categories: knownSecondary } as T);

  const secondary = resolveSecondaryCategories(base);
  if (secondary.length === 0) {
    if (!base.categories?.length) {
      return category === event.category ? base : ({ ...base, category } as T);
    }
    const { categories: _removed, ...rest } = base;
    return rest as T;
  }
  return { ...base, categories: secondary };
}

export function eventInCategory(
  event: {
    category: EventCategory;
    categories?: EventCategory[];
  },
  category: EventCategory,
): boolean {
  if (event.category === category) return true;
  return event.categories?.includes(category) ?? false;
}

/**
 * Hub membership after the same resolve path used by listings — not raw
 * keyword hits (bare “aventura” / “tour” in nightlife copy must not match).
 */
export function matchesCategory(
  event: {
    title: string;
    description: string;
    category: EventCategory;
    categories?: EventCategory[];
  },
  category: EventCategory,
): boolean {
  return eventInCategory(
    {
      category: event.category,
      categories: resolveSecondaryCategories(event),
    },
    category,
  );
}
