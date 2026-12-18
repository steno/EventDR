export type EventCategory =
  | "music"
  | "business"
  | "concert"
  | "parties"
  | "halloween"
  | "christmas"
  | "food-drinks"
  | "festivals"
  | "dance"
  | "health-wellness"
  | "performances"
  | "sports"
  | "culture"
  | "adventure";

export type EventFormat = "physical" | "digital" | "hybrid";

export type EventSourceType =
  | "seed"
  | "community"
  | "instagram"
  | "whatsapp"
  | "crawl";

export type EventStatus = "pending" | "approved" | "rejected";

export interface Venue {
  slug: string;
  name: string;
  city: string;
  description: string;
  lat: number;
  lng: number;
  emoji?: string;
  imageUrl?: string;
  instagram?: string;
  website?: string;
  /** E.164 or local DR number for click-to-call. */
  phone?: string;
  /**
   * Facebook Page id with physical `location` — Instagram spotlight
   * `location_id` (Pages Search). Not a Google place_id.
   */
  facebookPlaceId?: string;
  /** Google Places place_id when confirmed (assessments / enricher). */
  googlePlaceId?: string;
  /**
   * Persisted Place Details (rating-only) snapshot — reuse instead of re-billing
   * Places API on every cache miss / venue page load.
   */
  googleRating?: number;
  googleReviewCount?: number;
  /** ISO timestamp when googleRating was last fetched from Places. */
  googleRatingFetchedAt?: string;
  /**
   * Cached Place Details review sample (Atmosphere) — pulled once per venue
   * for opinion-draft aggregation; reuse to avoid re-billing.
   */
  googleReviews?: { text: string; rating?: number }[];
  /** ISO timestamp when googleReviews were last fetched. */
  googleReviewsFetchedAt?: string;
  /** Show a "Temporarily closed" tag while the venue is shut for maintenance, etc. */
  temporarilyClosed?: boolean;
  /** Show a "Permanently closed" tag after a farewell / no-reopen closure. */
  permanentlyClosed?: boolean;
}

/** Crowd fit for venue assessments — aligns with home local/visitor pools. */
export type CrowdFit =
  | "local"
  | "visitor"
  | "mixed"
  | "family"
  | "nightlife";

export type AssessmentAxis =
  | "recommend"
  | "value"
  | "atmosphere"
  | "reliability"
  | "practical";

export type AssessmentSourceKind =
  | "google_places"
  | "editorial"
  | "pop_pulse"
  | "social_mention";

export interface AssessmentSource {
  kind: AssessmentSourceKind;
  /** e.g. Google place_id, "home-layout:visitor" */
  ref?: string;
  label: string;
  rating?: number;
  reviewCount?: number;
  fetchedAt?: string;
  /** Short attributed snippets — never full review dumps. */
  snippets?: string[];
}

export interface AssessmentTheme {
  /** i18n key under venues.assessment.themes */
  key: string;
  sentiment: "positive" | "mixed" | "negative" | "neutral";
  audience?: CrowdFit;
}

export interface VenueAssessment {
  venueSlug: string;
  /** 0–1; UI hidden below ASSESSMENT_CONFIDENCE_THRESHOLD */
  confidence: number;
  /**
   * Category key (Places/sentiment still use this).
   * Guest-facing copy must use `body` — never show shared verdict templates alone.
   */
  verdictKey: string;
  /**
   * Unique guest-facing tip for THIS venue only.
   * Required for display — shared verdictKey strings are unacceptable as the tip.
   */
  body: string;
  localized?: Partial<Record<"en" | "es" | "fr", string>>;
  crowdFit: CrowdFit[];
  /** Sparse 1–5 scores; omit axes with no evidence */
  axes: Partial<Record<AssessmentAxis, number>>;
  themes: AssessmentTheme[];
  sources: AssessmentSource[];
  googlePlaceId?: string;
  updatedAt: string;
  /** Who last wrote this: "seed" | "cron:places" | "admin" */
  updatedBy: string;
}

/**
 * Unique short take for a specific event or recurring night.
 * Never reuse venue template copy — body must be written for this night/series.
 */
export interface EventOpinion {
  /** Matches Event.id when known */
  eventId?: string;
  /**
   * Fallback match for recurring series: `${venueSlug}:${recurrence}:${day}`
   * e.g. "lax-cabarete:weekly:5" for Friday reggae.
   */
  seriesKey?: string;
  /** One or two sentences — the opinion itself (EN default). */
  body: string;
  localized?: Partial<Record<"en" | "es" | "fr", string>>;
  /**
   * Price feel for this night — required when known.
   * Prefer omitting the whole opinion over guessing.
   */
  priceFeel?: PriceFeel;
  /** Short price note (EN), e.g. "No cover · drinks tourist-priced" */
  priceNote?: string;
  priceNoteLocalized?: Partial<Record<"en" | "es" | "fr", string>>;
  /** Always shown: what this is based on */
  attribution: string;
  /** Optional public rating cite, e.g. Google 4.4 · 1.5k reviews */
  ratingCite?: string;
  /** Structured Google rating for the live ★ chip (preferred over parsing ratingCite). */
  googleRating?: number;
  googleReviewCount?: number;
  /** Research notes / URLs for editors — not shown in UI */
  researchNotes?: string;
  updatedAt: string;
}

/** Guest-facing price band for opinions and venue tips. */
export type PriceFeel =
  | "free"
  | "budget"
  | "moderate"
  | "upscale"
  | "varies";

/**
 * Sparse age policy when the source states it explicitly.
 * Omit when unknown — never infer from category or venue vibe.
 */
export type AgeHint = "all-ages" | "family" | "18-plus" | "21-plus";

export type EventRecurrence = "daily" | "weekly" | "weekdays" | "weekends";

/** One detail-hero carousel frame; venueSlug drives the active “View venue” link. */
export interface EventGallerySlide {
  imageUrl: string;
  venueSlug?: string;
  /** Short a11y / caption label (e.g. "Friday opening"). */
  label?: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  /**
   * Compact searchable copy for list payloads (descriptions are stripped).
   * Not rendered in cards — client search only.
   */
  searchText?: string;
  date: string;
  endDate?: string;
  time?: string;
  location: string;
  /** Street address when known (e.g. Calle Duarte 37). */
  address?: string;
  venue?: string;
  venueSlug?: string;
  /** Contact phone when known (venue default or event-specific). */
  phone?: string;
  category: EventCategory;
  /** Extra category tabs/listings where this event should also appear. */
  categories?: EventCategory[];
  /** Show a "Temporarily closed" tag on cards while the venue/event is paused. */
  temporarilyClosed?: boolean;
  /** Show a "Permanently closed" tag after a farewell / no-reopen closure. */
  permanentlyClosed?: boolean;
  /** Show a "Sold out" tag when tickets/spots are gone but the listing stays visible. */
  soldOut?: boolean;
  format: EventFormat;
  trending?: boolean;
  sourceUrl?: string;
  /** Online ticket purchase page when different from sourceUrl. */
  ticketUrl?: string;
  /** No admission charge — show free label when there is no ticket link. */
  isFree?: boolean;
  /** Display-ready admission price when paid at the door (e.g. "RD$250"). */
  admissionPrice?: string;
  /** Pricing varies — show call-for-pricing CTA when a phone is available. */
  callForPricing?: boolean;
  /**
   * Guest-facing age policy when known (All ages / Family / 18+ / 21+).
   * Omit when the source does not state it.
   */
  ageHint?: AgeHint;
  imageEmoji?: string;
  imageUrl?: string;
  /**
   * Detail-page hero carousel slides (curated). Each slide may point at a
   * different venue so the “View venue” link updates with the active image.
   */
  gallery?: EventGallerySlide[];
  /** Named performers when announced in the source. */
  lineup?: string[];
  /**
   * Extra Instagram photo-tag handles (DJs, promoters, headliners) — no @.
   * Spotlight merges these with `Venue.instagram`; never scraped from description.
   */
  photoTags?: string[];
  /**
   * Participating places for multi-venue events (e.g. Restaurant Week spots).
   * Shown as chips; suppresses the Google Maps place-row link when set.
   */
  participants?: string[];
  communitySubmitted?: boolean;
  sourceType?: EventSourceType;
  status?: EventStatus;
  /**
   * When the listing was first added (ISO). Used for home “New”; omitted on
   * seed-only fallbacks that never hit Firestore.
   */
  createdAt?: string;
  lat?: number;
  lng?: number;
  /** Repeating local happenings — always match the right day filters */
  recurrence?: EventRecurrence;
  /** 0=Sun … 6=Sat; used when recurrence is "weekly" */
  recurrenceDay?: number;
  /** 0=Sun … 6=Sat; used when recurrence is "weekly" on multiple days */
  recurrenceDays?: number[];
  /** Full translations when approved (en/es/fr). */
  localized?: {
    title: Partial<Record<"en" | "es" | "fr", string>>;
    description: Partial<Record<"en" | "es" | "fr", string>>;
  };
}

export interface CategoryMeta {
  id: EventCategory;
  label: string;
  emoji: string;
  gradient: string;
  /** Soft tint for browse pills — personality without competing with the label. */
  chip: string;
}

export interface PushSubscriptionPayload {
  endpoint: string;
  keys: { p256dh: string; auth: string };
  locale?: string;
  lat?: number;
  lng?: number;
}
