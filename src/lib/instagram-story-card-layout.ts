import type { Locale } from "@/i18n/config";
import type { Event } from "./types";
import { formatEventPlace } from "./event-location";
import { formatEventDateRange } from "./format-date";

/** Shared 9:16 Instagram story / Reel card layout (matches Share → Instagram). */
export const STORY_W = 1080;
export const STORY_H = 1920;
/**
 * Fixed cream-card poster ratio for feed post + story/Reel (same silhouette
 * every time — square and portrait flyers no longer reshape the card).
 */
export const POSTER_RATIO_W = 3;
export const POSTER_RATIO_H = 4;
export const CARD_PAD = 72;
export const CARD_W = STORY_W - CARD_PAD * 2;
export const CARD_X = CARD_PAD;
/**
 * Card top inset on the 9:16 story canvas. Height is locked to 3:4 of CARD_W
 * so story/Reel posters match the feed still.
 */
export const CARD_Y = 72;
export const CARD_RADIUS = 48;
/** Fixed 3:4 hero slot inside the cream card on the story canvas. */
export const IMAGE_H = Math.round((CARD_W * POSTER_RATIO_H) / POSTER_RATIO_W);
/** Padding from hero bottom to first title line (server = glyph top; canvas ≈ baseline). */
export const TEXT_PAD_TOP = 28;
export const TITLE_LINE_STEP = 60;
export const TITLE_META_GAP = 12;
export const META_LINE_STEP = 44;
export const SITE_GAP = 24;
export const SITE_LINE_H = 36;
export const SITE_PAD_BOTTOM = 36;

/**
 * Cream text block under the hero. Feed cards use title + site only
 * (`metaLines = 0`) so the flyer can fill more of the card width.
 */
export function storyCardTextHeight(
  titleLines: number,
  metaLines = 0,
): number {
  const titles = Math.max(1, Math.min(3, titleLines));
  const metas = Math.max(0, Math.min(2, metaLines));
  return (
    TEXT_PAD_TOP +
    titles * TITLE_LINE_STEP +
    (metas > 0 ? TITLE_META_GAP + metas * META_LINE_STEP : 0) +
    SITE_GAP +
    SITE_LINE_H +
    SITE_PAD_BOTTOM
  );
}

/**
 * Card height hugs title/footer — no empty cream under pop-event.com.
 * Callers should pass the wrapped title line count for this event.
 */
export function storyCardHeight(titleLines: number, metaLines = 0): number {
  return IMAGE_H + storyCardTextHeight(titleLines, metaLines);
}

/** Flyer-filled cream card height on the 9:16 story canvas. */
export const CARD_H = IMAGE_H;

/** Instagram feed still (3:4). Spotlight + /api/ig-card use this frame. */
export const FEED_CARD_W = STORY_W;
export const FEED_CARD_H = Math.round(
  (FEED_CARD_W * POSTER_RATIO_H) / POSTER_RATIO_W,
);
/**
 * Field frame around the cream poster on the 3:4 feed still.
 * Matched to the posted Vinoteca / Tasty / Cámara cards: 72 side → cream
 * locked to 3:4 → ~96 top/bottom.
 */
export const FEED_CARD_PAD = 72;

/**
 * Largest 3:4 box inside maxW×maxH — equal poster footprint for every event.
 */
export function posterCardSize(
  maxW: number,
  maxH: number,
): { width: number; height: number } {
  const widthCap = Math.max(1, Math.floor(maxW));
  const heightCap = Math.max(1, Math.floor(maxH));
  const byWidthH = Math.round((widthCap * POSTER_RATIO_H) / POSTER_RATIO_W);
  if (byWidthH <= heightCap) {
    return { width: widthCap, height: Math.max(1, byWidthH) };
  }
  return {
    width: Math.max(
      1,
      Math.round((heightCap * POSTER_RATIO_W) / POSTER_RATIO_H),
    ),
    height: heightCap,
  };
}

/**
 * Map card `object-*` classes (from getEventCardObjectPosition) to a sharp
 * cover gravity / canvas draw anchor. Default top — same as site poster tiles.
 */
export type FlyerCoverAnchor =
  | "top"
  | "centre"
  | "bottom"
  | "left"
  | "right"
  | "northwest"
  | "northeast"
  | "southwest"
  | "southeast";

/** Cover-crop bias in 0–1, matching CSS object-position percentages. */
export type FlyerCoverBias = { x: number; y: number };

function clamp01(n: number): number {
  if (!Number.isFinite(n)) return 0.5;
  return Math.min(1, Math.max(0, n));
}

export function flyerCoverBiasFromAnchor(
  anchor: FlyerCoverAnchor,
): FlyerCoverBias {
  const x =
    anchor === "left" || anchor === "northwest" || anchor === "southwest"
      ? 0
      : anchor === "right" || anchor === "northeast" || anchor === "southeast"
        ? 1
        : 0.5;
  const y =
    anchor === "top" || anchor === "northwest" || anchor === "northeast"
      ? 0
      : anchor === "bottom" || anchor === "southwest" || anchor === "southeast"
        ? 1
        : 0.5;
  return { x, y };
}

export function flyerCoverAnchorFromObjectPosition(
  objectPosition: string | undefined,
): FlyerCoverAnchor {
  const raw = objectPosition?.trim() ?? "";
  if (!raw || raw === "object-top" || raw.startsWith("object-top ")) {
    return "top";
  }
  if (raw === "object-bottom" || raw.startsWith("object-bottom ")) {
    return "bottom";
  }
  if (raw === "object-left" || raw.startsWith("object-left ")) {
    return "left";
  }
  if (raw === "object-right" || raw.startsWith("object-right ")) {
    return "right";
  }
  // object-[50%_42%] — vertical bias from the Y % (CSS object-position).
  const pct = raw.match(/^object-\[(\d+(?:\.\d+)?)%_(\d+(?:\.\d+)?)%\]/);
  if (pct) {
    const x = Number(pct[1]);
    const y = Number(pct[2]);
    const xSide = x < 40 ? "west" : x > 60 ? "east" : "";
    const ySide = y < 40 ? "north" : y > 60 ? "south" : "";
    if (xSide && ySide) {
      const corner = `${ySide}${xSide}` as FlyerCoverAnchor;
      return corner;
    }
    if (ySide === "north") return "top";
    if (ySide === "south") return "bottom";
    if (xSide === "west") return "left";
    if (xSide === "east") return "right";
    return "centre";
  }
  if (raw.includes("object-center") || raw.includes("object-[50%_50%]")) {
    return "centre";
  }
  return "top";
}

/**
 * Prefer exact `%` object-position so IG cards match site card crops.
 * Named anchors still snap to edges / centre.
 */
export function flyerCoverBiasFromObjectPosition(
  objectPosition: string | undefined,
): FlyerCoverBias {
  const raw = objectPosition?.trim() ?? "";
  const pct = raw.match(/^object-\[(\d+(?:\.\d+)?)%_(\d+(?:\.\d+)?)%\]/);
  if (pct) {
    return {
      x: clamp01(Number(pct[1]) / 100),
      y: clamp01(Number(pct[2]) / 100),
    };
  }
  return flyerCoverBiasFromAnchor(
    flyerCoverAnchorFromObjectPosition(objectPosition),
  );
}

/**
 * Fallback / cream-card tokens. The outer field gradient is derived per flyer
 * (`instagram-story-card-field`) — these oranges only apply when sampling fails.
 */
export const STORY_COLORS = {
  gradientFrom: "#f97316",
  gradientTo: "#be123c",
  brand: "rgba(255,255,255,0.92)",
  card: "#fff7ed",
  imageFallback: "#fed7aa",
  title: "#7c2d12",
  meta: "#9a3412",
  site: "#c2410c",
} as const;

export function wrapTextLines(
  text: string,
  maxCharsPerLine: number,
  maxLines: number,
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0 || maxLines < 1) return [];

  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length <= maxCharsPerLine) {
      current = next;
      continue;
    }
    if (current) lines.push(current);
    current = word;
    if (lines.length >= maxLines) {
      current = "";
      break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);

  if (lines.length === maxLines) {
    const consumed = lines.join(" ");
    const full = words.join(" ");
    if (full.length > consumed.length) {
      const last = lines[maxLines - 1] ?? "";
      lines[maxLines - 1] =
        last.length > 1 ? `${last.replace(/[.,;:–—-]?$/, "")}…` : "…";
    }
  }
  return lines;
}

export function storyCardMetaLine(event: Event, locale: Locale): string {
  const when = formatEventDateRange(event.date, locale, {
    endDate: event.endDate,
    short: true,
  });
  return [when, event.time, formatEventPlace(event)]
    .filter((part) => part && String(part).trim())
    .join(" · ");
}

/** Same-origin (or /events|/og path) so the browser canvas is not tainted. */
export function storyCardImageSrc(imageUrl?: string): string | null {
  if (!imageUrl?.trim()) return null;
  const raw = imageUrl.trim();
  if (raw.startsWith("/")) return raw;
  try {
    const url = new URL(raw);
    if (
      url.pathname.startsWith("/events/") ||
      url.pathname.startsWith("/og/") ||
      url.pathname.startsWith("/venues/")
    ) {
      return `${url.pathname}${url.search}`;
    }
    if (typeof window !== "undefined" && url.origin === window.location.origin) {
      return `${url.pathname}${url.search}`;
    }
  } catch {
    return null;
  }
  return null;
}
