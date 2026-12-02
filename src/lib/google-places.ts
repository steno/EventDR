import type { Venue } from "@/lib/types";

export interface GooglePlaceReview {
  text: string;
  rating?: number;
}

export interface GooglePlaceDetails {
  placeId: string;
  rating?: number;
  userRatingCount?: number;
  /** Full review texts used for sentiment aggregation (up to 5). */
  reviews: GooglePlaceReview[];
  /** Short quotes for UI attribution. */
  snippets: string[];
}

export interface PlacesProbeResult {
  ok: boolean;
  configured: boolean;
  step: "config" | "text_search" | "place_details" | "done";
  placeId?: string;
  rating?: number;
  reviewCount?: number;
  reviewTexts?: number;
  status?: number;
  error?: string;
}

export function isGooglePlacesConfigured(): boolean {
  return Boolean(process.env.GOOGLE_PLACES_API_KEY?.trim());
}

function apiKey(): string | null {
  return process.env.GOOGLE_PLACES_API_KEY?.trim() || null;
}

async function readError(res: Response): Promise<string> {
  try {
    const body = (await res.json()) as {
      error?: { message?: string; status?: string };
      message?: string;
    };
    return (
      body.error?.message ||
      body.message ||
      `${res.status} ${res.statusText}`
    );
  } catch {
    return `${res.status} ${res.statusText}`;
  }
}

/**
 * Resolve a Google place_id from venue name + optional coords.
 * Tries several query variants (aliases, ASCII fold, city splits).
 */
export async function findPlaceId(
  name: string,
  venue?: Partial<Pick<Venue, "lat" | "lng" | "city" | "slug">>,
): Promise<string | null> {
  const probed = await findPlaceIdWithStatus(name, venue);
  return probed.placeId ?? null;
}

function asciiFold(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/ü/gi, "u")
    .replace(/ñ/gi, "n");
}

/** Extra Text Search queries when the seed name alone misses Google. */
const PLACE_SEARCH_ALIASES: Record<string, string[]> = {
  "lokuras-pop": [
    "Lokura's Pop Bar Café Puerto Plata",
    "Lokuras Pop Puerto Plata",
    "Lokura's Pop Profesor Juan Bosch",
    "Lokuras Bar Caffe Puerto Plata",
  ],
  "el-patio-de-frida": [
    "El Patio de Frida Puerto Plata",
    "El Patio de Frida Profesor Juan Bosch",
    "Patio de Frida Paseo Doña Blanca",
  ],
  "the-last-drink": [
    "The Last Drink Puerto Plata",
    "The Last Drink Puente de la Guinea",
    "Last Drink Maggy Bar Puerto Plata",
    "Repuestos Amin Cid Racing José del Carmen Ariza",
  ],
  "nova-salud-bienestar": [
    "Nova Salud Bienestar Puerto Plata",
    "Centro Nova Salud Margarita Mears",
    "NOVA Salud y Bienestar Puerto Plata",
  ],
  "camara-comercio-puerto-plata": [
    "Cámara de Comercio Puerto Plata Beller",
    "Camara de Comercio y Produccion Puerto Plata",
    "Salón Fernando Cueto Cámara Puerto Plata",
  ],
  "ambar-lounge-pop": [
    "Ambar Lounge POP Puerto Plata",
    "Ámbar Lounge Luis Ginebra",
    "Ambar Lounge Av Luis Ginebra 45",
  ],
  "pregame-roof-puerto-plata": [
    "Pregame Roof Puerto Plata",
    "Pregame Rooftop Luis Ginebra",
    "Pregame Roof Av Luis Ginebra 45",
  ],
  "cedaky-mall": [
    "Cedaky Mall Puerto Plata",
    "Cedāky Mall Manolo Tavárez Justo",
    "Cedaky Mall Las Yaguitas",
  ],
  "el-mirador-de-finely": [
    "El Mirador de Finely Puerto Plata",
    "Finely Saludable Cerro Mar",
    "Calle Esmeralda 53 Cerro Mar Puerto Plata",
  ],
  "luna-lounge-lcb": [
    "Luna Lounge LCB Puerto Plata",
    "Luna Disco Bar Luis Ginebra",
    "Luna Lounge Av Luis Ginebra 42",
  ],
  "hotel-villa-taina": [
    "Hotel Villa Taina Cabarete",
    "Villa Taina Cabarete Beach",
    "Villa Taina Calle Principal Cabarete",
  ],
  "terramar-pickleball-club": [
    "Terramar Pickleball Club Sosua",
    "SV Terramar Pickleball",
    "Terramar Pickleball Club Cabarete",
  ],
  "ivan-garcia-teatro-escuela": [
    "Iván García Teatro Escuela Puerto Plata",
    "Teatro Escuela Ivan Garcia Juan Bosch",
    "IGTE Puerto Plata",
  ],
  "pingui-bar": [
    "Pingui Bar El Pueblito Puerto Plata",
    "Pingui Bar Restaurant Playa El Pueblito Puerto Plata",
    "Pingüi Bar Puerto Plata",
  ],
  "crazy-lobster-maimon": [
    "Crazy Lobster Bar And Grill Maimon Puerto Plata",
    "Crazy Lobster Playa Los Cocos Maimon",
    "Crazy Lobster Amber Cove Puerto Plata",
  ],
  "don-limon-cofresi": [
    "Don Limon Cofresi Puerto Plata",
    "Don Limón Playa Cofresí",
    "Don Limon Bar and Grill Cofresi",
  ],
  "los-tres-cocos-cofresi": [
    "Los Tres Cocos Cofresi Puerto Plata",
    "Los Tres Cocos La Roka Cofresi",
    "Los Tres Cocos Puerto Plata restaurant",
  ],
  "hotel-ocean-winds": [
    "Hotel Ocean Winds Costambar",
    "Ocean Winds Hotel Calle Guayacanes Puerto Plata",
    "Amado's Restaurante Costambar",
  ],
  "iberostar-waves-costa-dorada": [
    "Iberostar Waves Costa Dorada",
    "Iberostar Costa Dorada Puerto Plata",
    "Iberostar Costa Dorada",
  ],
  "gran-ventana-beach-resort": [
    "Gran Ventana Beach Resort",
    "Gran Ventana Playa Dorada",
    "Hotel Gran Ventana Puerto Plata",
  ],
  "cofresi-palm-beach-spa": [
    "Cofresi Palm Beach Spa Resort",
    "Cofresí Palm Beach Puerto Plata",
    "Cofresi Palm Lifestyle Holidays",
  ],
  "playa-cofresi": [
    "Playa Cofresí Puerto Plata",
    "Cofresí Beach Puerto Plata",
    "Playa cofresi publica Puerto Plata",
  ],
  "estadio-leonel-placido": [
    "Estadio Leonel Plácido Puerto Plata",
    "Polideportivo Puerto Plata Hugo Kunhardt",
    "Atlántico FC estadio Puerto Plata",
  ],
  "zona-acapella-club": [
    "Zona Acapella Club Puerto Plata",
    "Acapella Club Malecón Puerto Plata",
    "Zona Acapella Cuarto de Milla",
  ],
  "vinoteca-wine-house": [
    "Vinoteca Wine House Puerto Plata",
    "La Vinoteca Hotel Marien Costa Dorada",
    "Vinoteca Marien Puerto Plata",
  ],
  "tasty-food-park-puerto-plata": [
    "Tasty Food Park Puerto Plata",
    "Tasty Food Park Av. 27 de Febrero",
    "TastyFoodPark Puerto Plata",
  ],
  "latinwok-plaza-uno": [
    "Latin Wok Plaza Uno Puerto Plata",
    "Latinwok Plaza 1 Luis Ginebra",
    "Latin Wok Av. Luis Ginebra Puerto Plata",
  ],
  "desarrollo-fitness-cabarete": [
    "Desarrollo Fitness Cabarete",
    "Desarrollo Fitness Cabarete Run Festival",
    "@desarrollo_fitness_cabarete",
  ],
  "cabarete-boxing-club": [
    "Cabarete Boxing Club",
    "Cabarete Boxing Club Dominican Republic",
    "Khong Kwan Cabarete Boxing",
    "@cabareteboxingclub",
  ],
  "la-quinta-rosa": [
    "La Quinta Rosa Puerto Plata",
    "La Quinta Rosa Calle 12 de Julio",
    "@laquintarosapop",
  ],
  "pop-cinemas-playa-dorada": [
    "POP Cinemas Playa Dorada",
    "Pop Cinemas Playa Dorada Mall",
    "Cine Playa Dorada Puerto Plata",
  ],
  "le-petit-francois": [
    "Le Petit François Playa Dorada",
    "Le petit Francois El Pueblito Puerto Plata",
    "Petit Francois Playa Chaparral",
  ],
  "waterfront-playa-alicia": [
    "Waterfront Playa Alicia Sosua",
    "Waterfront Restaurant Playa Alicia",
    "Waterfront Playa Alicia El Batey",
  ],
  "finca-papirucho": [
    "Río Sonador Finca Papirucho",
    "Finca Papirucho Yasica Arriba",
    "Rio Sonador Yasica Puerto Plata",
  ],
  "sunset-grill-velero": [
    "Velero Sunset Grill restaurant Cabarete",
    "Sunset Grill Velero Beach Resort",
    "Sunset Grill at Velero Cabarete",
  ],
  "charco-los-militares": [
    "Charco de los Militares Tubagua",
    "Charcos de los Militares Puerto Plata",
    "Charco Los Militares Tubagua",
  ],
  "la-rejoya": [
    "La Rejoya Puerto Plata",
    "La Rejoya waterfall Juan de Nina",
    "Cascada La Rejoya Camu",
  ],
  "rio-martinico": [
    "Rio Martinico Madre Vieja Sosua",
    "Río Martinico Sosúa",
    "Rio Azul Madre Vieja Sosua",
  ],
  "jamao-al-norte": [
    "Jamao Ecotours Jamao al Norte",
    "Jamao al Norte kayak",
    "Parque Central Jamao al Norte Espaillat",
  ],
  "sea-horse-ranch": [
    "Sea Horse Ranch Sosua Cabarete",
    "Sea Horse Ranch Sosúa",
    "Sea Horse Ranch Cabarete Dominican Republic",
  ],
  "the-beach-club-sea-horse": [
    "The Beach Club Sea Horse Ranch Sosúa",
    "The Beach Club at Sea Horse Ranch Cabarete",
    "Beach Club Sea Horse Ranch Dominican Republic",
  ],
  "paseo-dona-blanca": [
    "Paseo de Doña Blanca Puerto Plata",
    "Paseo Dona Blanca Puerto Plata",
    "Calle Rosada Puerto Plata",
  ],
  "letrero-puerto-plata": [
    "Letrero Puerto Plata Malecón",
    "Parador Fotográfico Puerto Plata",
    "Parador Turístico Puerto Plata letras",
  ],
  "faro-puerto-plata": [
    "Faro de Puerto Plata",
    "Puerto Plata Lighthouse",
    "Faro La Puntilla Puerto Plata",
  ],
  "grecialandia": [
    "Grecialandia Puerto Plata",
    "Residencia Grecia El Cupey",
    "Grecialandia El Pueblo Griego en el Caribe",
  ],
  "cuartel-bomberos-puerto-plata": [
    "Cuartel de Bomberos Puerto Plata",
    "Cuerpo de Bomberos Puerto Plata",
    "Bomberos Municipales Puerto Plata Malecón",
  ],
  "el-batey-sosua": [
    "El Batey Sosua Dominican Republic",
    "Pedro Clisante Sosua",
  ],
  "bar-39-sosua": [
    "39th street beach bar Sosua",
    "Bar 39 Playa Sosua",
    "Bar 39 Sosua Beach",
  ],
  "flip-flop-sports-bar-sosua": [
    "Flip Flop Sports Bar Sosua",
    "Flip Flop Sports Bar The Yellow Steps",
    "The Yellow Steps Sosua",
  ],
  "paella-pop-el-pueblito": [
    "Paella POP Playa El Pueblito Puerto Plata",
    "Paella POP El Pueblito",
  ],
};

function buildPlaceQueries(
  name: string,
  venue?: Partial<Pick<Venue, "lat" | "lng" | "city" | "slug">>,
): string[] {
  const queries: string[] = [];
  const push = (q: string) => {
    const t = q.trim();
    if (t && !queries.includes(t)) queries.push(t);
  };

  const city = venue?.city?.trim() ?? "";
  const cityParts = city
    .split(/[-–,\/]| and /i)
    .map((p) => p.trim())
    .filter(Boolean);

  push(`${name} ${city} Dominican Republic`.replace(/\s+/g, " "));
  push(`${name} Dominican Republic`);
  push(name);
  for (const part of cityParts) {
    push(`${name} ${part} Dominican Republic`);
  }
  push(asciiFold(`${name} ${city} Dominican Republic`));

  if (venue?.slug && PLACE_SEARCH_ALIASES[venue.slug]) {
    for (const alias of PLACE_SEARCH_ALIASES[venue.slug]) {
      push(alias);
      push(`${alias} Dominican Republic`);
    }
  }

  return queries;
}

async function textSearchPlaceId(
  textQuery: string,
  venue?: Partial<Pick<Venue, "lat" | "lng">>,
): Promise<{ placeId?: string; status?: number; error?: string }> {
  const key = apiKey();
  if (!key) return { error: "GOOGLE_PLACES_API_KEY missing" };

  const body: Record<string, unknown> = {
    textQuery,
    maxResultCount: 1,
    languageCode: "en",
  };
  if (
    typeof venue?.lat === "number" &&
    Number.isFinite(venue.lat) &&
    typeof venue?.lng === "number" &&
    Number.isFinite(venue.lng)
  ) {
    body.locationBias = {
      circle: {
        center: { latitude: venue.lat, longitude: venue.lng },
        radius: 8000,
      },
    };
  }

  try {
    const res = await fetch(
      "https://places.googleapis.com/v1/places:searchText",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": key,
          "X-Goog-FieldMask": "places.id,places.name",
        },
        body: JSON.stringify(body),
        cache: "no-store",
      },
    );
    if (!res.ok) {
      return { status: res.status, error: await readError(res) };
    }
    const data = (await res.json()) as {
      places?: { id?: string; name?: string }[];
    };
    const place = data.places?.[0];
    const raw = place?.id ?? place?.name;
    const placeId = raw?.replace(/^places\//, "") ?? undefined;
    if (!placeId) {
      return { status: res.status, error: "Text Search returned no places" };
    }
    return { placeId, status: res.status };
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : "Text Search network error",
    };
  }
}

export type PlaceLocationResult = {
  placeId: string;
  lat: number;
  lng: number;
  displayName?: string;
};

/**
 * Resolve lat/lng for a venue name via Places Text Search (ingest venue linking).
 */
export async function findPlaceLocation(
  name: string,
  city?: string,
): Promise<PlaceLocationResult | null> {
  const key = apiKey();
  if (!key || !name.trim()) return null;

  const textQuery = `${name.trim()} ${city?.trim() ?? ""} Dominican Republic`
    .replace(/\s+/g, " ")
    .trim();

  try {
    const res = await fetch(
      "https://places.googleapis.com/v1/places:searchText",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": key,
          "X-Goog-FieldMask":
            "places.id,places.displayName,places.location",
        },
        body: JSON.stringify({
          textQuery,
          maxResultCount: 1,
          languageCode: "en",
        }),
        cache: "no-store",
      },
    );
    if (!res.ok) return null;

    const data = (await res.json()) as {
      places?: {
        id?: string;
        name?: string;
        displayName?: { text?: string };
        location?: { latitude?: number; longitude?: number };
      }[];
    };
    const place = data.places?.[0];
    const raw = place?.id ?? place?.name;
    const placeId = raw?.replace(/^places\//, "");
    const lat = place?.location?.latitude;
    const lng = place?.location?.longitude;
    if (
      !placeId ||
      typeof lat !== "number" ||
      typeof lng !== "number" ||
      !Number.isFinite(lat) ||
      !Number.isFinite(lng)
    ) {
      return null;
    }
    return {
      placeId,
      lat,
      lng,
      displayName: place?.displayName?.text,
    };
  } catch {
    return null;
  }
}

export async function findPlaceIdWithStatus(
  name: string,
  venue?: Partial<Pick<Venue, "lat" | "lng" | "city" | "slug">>,
): Promise<{ placeId?: string; status?: number; error?: string }> {
  if (!apiKey() || !name.trim()) {
    return { error: "GOOGLE_PLACES_API_KEY missing or empty name" };
  }

  const queries = buildPlaceQueries(name, venue);
  let lastError = "Text Search returned no places";
  let lastStatus: number | undefined;

  for (const query of queries) {
    const result = await textSearchPlaceId(query, venue);
    if (result.placeId) return result;
    lastError = result.error ?? lastError;
    lastStatus = result.status ?? lastStatus;
  }

  return { status: lastStatus, error: lastError };
}

function toSnippet(text: string, max = 140): string {
  const t = text.trim();
  if (t.length <= max) return t;
  return `${t.slice(0, max - 1)}…`;
}

/**
 * Place Details field masks map to Google SKUs:
 * - rating: Enterprise (rating + count) — no Atmosphere surcharge
 * - reviews: Enterprise + Atmosphere (review text) — ~$25/1k after free cap
 * Default is rating-only so callers do not accidentally bill Atmosphere.
 */
export type PlaceDetailsMode = "rating" | "reviews";

const PLACE_DETAILS_FIELD_MASK: Record<PlaceDetailsMode, string> = {
  rating: "id,rating,userRatingCount",
  reviews: "id,rating,userRatingCount,reviews.rating,reviews.text",
};

const PLACE_CONTACT_FIELD_MASK =
  "id,nationalPhoneNumber,internationalPhoneNumber";

export interface FetchPlaceDetailsOptions {
  /** @default "rating" */
  mode?: PlaceDetailsMode;
}

/** Place Details (New) — rating/count by default; review texts only when mode=reviews. */
export async function fetchPlaceDetails(
  placeId: string,
  options?: FetchPlaceDetailsOptions,
): Promise<GooglePlaceDetails | null> {
  const probed = await fetchPlaceDetailsWithStatus(placeId, options);
  return probed.details ?? null;
}

export async function fetchPlaceDetailsWithStatus(
  placeId: string,
  options?: FetchPlaceDetailsOptions,
): Promise<{
  details?: GooglePlaceDetails;
  status?: number;
  error?: string;
}> {
  const key = apiKey();
  if (!key || !placeId.trim()) {
    return { error: "GOOGLE_PLACES_API_KEY missing or empty placeId" };
  }

  const mode: PlaceDetailsMode = options?.mode ?? "rating";
  const id = placeId.startsWith("places/") ? placeId : `places/${placeId}`;

  try {
    const res = await fetch(`https://places.googleapis.com/v1/${id}`, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": PLACE_DETAILS_FIELD_MASK[mode],
      },
      cache: "no-store",
    });
    if (!res.ok) {
      return { status: res.status, error: await readError(res) };
    }

    const data = (await res.json()) as {
      id?: string;
      rating?: number;
      userRatingCount?: number;
      reviews?: { text?: { text?: string }; rating?: number }[];
    };

    const reviews: GooglePlaceReview[] = [];
    if (mode === "reviews") {
      for (const r of data.reviews ?? []) {
        const text = r.text?.text?.trim() ?? "";
        if (!text) continue;
        reviews.push({
          text,
          ...(typeof r.rating === "number" ? { rating: r.rating } : {}),
        });
        if (reviews.length >= 5) break;
      }
    }

    return {
      status: res.status,
      details: {
        placeId: (data.id ?? id).replace(/^places\//, ""),
        rating: data.rating,
        userRatingCount: data.userRatingCount,
        reviews,
        snippets: reviews.slice(0, 3).map((r) => toSnippet(r.text)),
      },
    };
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : "Place Details network error",
    };
  }
}

/** Place phone for ingest / event cards (Enterprise contact SKU). */
export async function fetchPlacePhone(placeId: string): Promise<string | undefined> {
  const key = apiKey();
  if (!key || !placeId.trim()) return undefined;

  const id = placeId.startsWith("places/") ? placeId : `places/${placeId}`;

  try {
    const res = await fetch(`https://places.googleapis.com/v1/${id}`, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": PLACE_CONTACT_FIELD_MASK,
      },
      cache: "no-store",
    });
    if (!res.ok) return undefined;

    const data = (await res.json()) as {
      internationalPhoneNumber?: string;
      nationalPhoneNumber?: string;
    };
    const raw =
      data.internationalPhoneNumber?.trim() ||
      data.nationalPhoneNumber?.trim();
    if (!raw) return undefined;

    const digits = raw.replace(/\D/g, "");
    if (digits.length === 10) return `+1${digits}`;
    if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
    if (digits.length >= 10) return raw.startsWith("+") ? raw : `+${digits}`;
    return undefined;
  } catch {
    return undefined;
  }
}

/** One-venue health check for ops / cron. */
export async function probeGooglePlaces(
  name: string,
  venue?: Partial<Pick<Venue, "lat" | "lng" | "city" | "slug">>,
): Promise<PlacesProbeResult> {
  if (!isGooglePlacesConfigured()) {
    return {
      ok: false,
      configured: false,
      step: "config",
      error: "GOOGLE_PLACES_API_KEY is not set",
    };
  }

  const search = await findPlaceIdWithStatus(name, venue);
  if (!search.placeId) {
    return {
      ok: false,
      configured: true,
      step: "text_search",
      status: search.status,
      error: search.error,
    };
  }

  // Probe uses rating-only — avoids Atmosphere SKU on health checks.
  const details = await fetchPlaceDetailsWithStatus(search.placeId, {
    mode: "rating",
  });
  if (!details.details) {
    return {
      ok: false,
      configured: true,
      step: "place_details",
      placeId: search.placeId,
      status: details.status,
      error: details.error,
    };
  }

  return {
    ok: true,
    configured: true,
    step: "done",
    placeId: details.details.placeId,
    rating: details.details.rating,
    reviewCount: details.details.userRatingCount,
    reviewTexts: details.details.reviews.length,
  };
}
