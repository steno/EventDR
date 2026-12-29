import sharp from "sharp";
import type { Locale } from "@/i18n/config";
import type { Event } from "./types";
import { getEventCardObjectPosition } from "./event-images";
import { SITE_URL } from "./site-url";
import {
  DEFAULT_STORY_FIELD,
  getStoryFieldOverride,
  STORY_FIELD_SAMPLE_SIZE,
  storyFieldGradientFromPixels,
  type StoryFieldGradient,
} from "./instagram-story-card-field";
import {
  CARD_RADIUS,
  CARD_W,
  CARD_X,
  CARD_Y,
  FEED_CARD_H,
  FEED_CARD_PAD,
  FEED_CARD_W,
  IMAGE_H,
  STORY_COLORS,
  STORY_H,
  STORY_W,
  flyerCoverBiasFromObjectPosition,
  posterCardSize,
  type FlyerCoverBias,
} from "./instagram-story-card-layout";

export {
  FEED_CARD_H,
  FEED_CARD_W,
  POSTER_RATIO_H,
  POSTER_RATIO_W,
  posterCardSize,
} from "./instagram-story-card-layout";

function absoluteImageUrl(raw: string | undefined, origin = SITE_URL): string | undefined {
  const value = raw?.trim();
  if (!value) return undefined;
  if (value.startsWith("/")) return `${origin.replace(/\/$/, "")}${value}`;
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return undefined;
    return parsed.toString();
  } catch {
    return undefined;
  }
}

/**
 * Load flyer bytes over HTTP only. Do not `path.join(process.cwd(), …)` —
 * NFT/Turbopack then traces the whole repo into Netlify’s server handler and
 * deploy fails with “request body too large”. Pass `request.nextUrl.origin`
 * from `/api/ig-card` so localhost fetches the same host.
 */
async function loadImageBuffer(
  raw: string | undefined,
  origin = SITE_URL,
): Promise<Buffer | null> {
  const url = absoluteImageUrl(raw, origin);
  if (!url) return null;
  try {
    const response = await fetch(url, {
      headers: { "User-Agent": "POP-Events-StoryCard/1.0" },
      signal: AbortSignal.timeout(20_000),
    });
    if (!response.ok) return null;
    const bytes = Buffer.from(await response.arrayBuffer());
    return bytes.length ? bytes : null;
  } catch {
    return null;
  }
}

function roundedRectSvg(
  width: number,
  height: number,
  radius: number,
  fill: string,
): Buffer {
  const svg = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="${width}" height="${height}" rx="${radius}" ry="${radius}" fill="${fill}"/>
</svg>`;
  return Buffer.from(svg);
}

async function fieldGradientFromFlyer(
  raw: Buffer | null,
  eventId?: string,
): Promise<StoryFieldGradient> {
  const override = getStoryFieldOverride(eventId);
  if (override) return override;
  if (!raw) return DEFAULT_STORY_FIELD;
  try {
    const { data, info } = await sharp(raw)
      .rotate()
      .resize(STORY_FIELD_SAMPLE_SIZE, STORY_FIELD_SAMPLE_SIZE, { fit: "cover" })
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    const channels = info.channels === 3 ? 3 : 4;
    return storyFieldGradientFromPixels(data, channels);
  } catch {
    return DEFAULT_STORY_FIELD;
  }
}

async function flyerCoverBuffer(
  raw: Buffer | null,
  width: number,
  height: number,
  bias: FlyerCoverBias = { x: 0.5, y: 0 },
): Promise<Buffer> {
  if (!raw) {
    return sharp({
      create: {
        width,
        height,
        channels: 3,
        background: STORY_COLORS.card,
      },
    })
      .png()
      .toBuffer();
  }

  // Cover into fixed 3:4, then extract with the same % bias as CSS object-position.
  const rotated = sharp(raw).rotate();
  const meta = await rotated.metadata();
  const sw = meta.width ?? 0;
  const sh = meta.height ?? 0;
  if (sw < 1 || sh < 1) {
    return sharp({
      create: {
        width,
        height,
        channels: 3,
        background: STORY_COLORS.card,
      },
    })
      .png()
      .toBuffer();
  }
  const scale = Math.max(width / sw, height / sh);
  const rw = Math.max(width, Math.round(sw * scale));
  const rh = Math.max(height, Math.round(sh * scale));
  const left = Math.min(
    rw - width,
    Math.max(0, Math.round((rw - width) * bias.x)),
  );
  const top = Math.min(
    rh - height,
    Math.max(0, Math.round((rh - height) * bias.y)),
  );
  return sharp(raw)
    .rotate()
    .resize(rw, rh)
    .extract({ left, top, width, height })
    .png()
    .toBuffer();
}

/**
 * Flyer-hue field + cream-rounded poster card (cover-cropped flyer).
 * Feed: fill the padded box exactly (equal field on all sides).
 * Story: lock the cream card to 3:4 inside the 9:16 canvas.
 */
async function composeBrandCard(opts: {
  event: Event;
  origin: string;
  canvasW: number;
  canvasH: number;
  maxCardW: number;
  maxCardH: number;
  /** When true, shrink to a 3:4 cream card inside the max box (story/Reel). */
  lockPosterRatio?: boolean;
  /** Preferred top-left when the card fills the max box (story). */
  preferCardX?: number;
  preferCardY?: number;
}): Promise<Buffer> {
  const raw = await loadImageBuffer(opts.event.imageUrl, opts.origin);
  const { width: cardW, height: cardH } = opts.lockPosterRatio
    ? posterCardSize(opts.maxCardW, opts.maxCardH)
    : {
        width: Math.max(1, Math.floor(opts.maxCardW)),
        height: Math.max(1, Math.floor(opts.maxCardH)),
      };
  const cardX =
    opts.preferCardX != null && cardW === opts.maxCardW
      ? opts.preferCardX
      : Math.round((opts.canvasW - cardW) / 2);
  const cardY =
    opts.preferCardY != null && cardH === opts.maxCardH
      ? opts.preferCardY
      : Math.round((opts.canvasH - cardH) / 2);
  const bias = flyerCoverBiasFromObjectPosition(
    getEventCardObjectPosition(opts.event.id),
  );

  const radius = Math.min(CARD_RADIUS, Math.floor(Math.min(cardW, cardH) / 8));
  const [hero, field] = await Promise.all([
    flyerCoverBuffer(raw, cardW, cardH, bias),
    fieldGradientFromFlyer(raw, opts.event.id),
  ]);

  const roundMask = await sharp(
    roundedRectSvg(cardW, cardH, radius, "#fff"),
  )
    .png()
    .toBuffer();

  const roundedCard = await sharp(hero)
    .ensureAlpha()
    .composite([{ input: roundMask, blend: "dest-in" }])
    .png()
    .toBuffer();

  const shadow = await sharp(
    roundedRectSvg(cardW, cardH, radius, "rgba(0,0,0,0.22)"),
  )
    .blur(18)
    .png()
    .toBuffer();

  const background = Buffer.from(`<svg width="${opts.canvasW}" height="${opts.canvasH}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${field.from}"/>
      <stop offset="100%" stop-color="${field.to}"/>
    </linearGradient>
  </defs>
  <rect width="${opts.canvasW}" height="${opts.canvasH}" fill="url(#bg)"/>
</svg>`);

  return sharp(background)
    .composite([
      { input: shadow, top: cardY + 18, left: cardX },
      { input: roundedCard, top: cardY, left: cardX },
    ])
    .jpeg({ quality: 88, mozjpeg: true })
    .toBuffer();
}

/**
 * Server-side 9:16 POP story / Reel card — fixed 3:4 cream poster on the field.
 */
export async function buildInstagramStoryCardPng(
  event: Event,
  _locale: Locale,
  origin = SITE_URL,
): Promise<Buffer> {
  return composeBrandCard({
    event,
    origin,
    canvasW: STORY_W,
    canvasH: STORY_H,
    maxCardW: CARD_W,
    maxCardH: IMAGE_H,
    lockPosterRatio: true,
    preferCardX: CARD_X,
    preferCardY: CARD_Y,
  });
}

/**
 * Feed photo (3:4 canvas). Cream poster locked to 3:4 inside FEED_CARD_PAD
 * (same measurements as the posted Vinoteca / Tasty / Cámara stills).
 */
export async function buildInstagramFeedCardJpeg(
  event: Event,
  _locale: Locale,
  origin = SITE_URL,
): Promise<Buffer> {
  return composeBrandCard({
    event,
    origin,
    canvasW: FEED_CARD_W,
    canvasH: FEED_CARD_H,
    maxCardW: FEED_CARD_W - FEED_CARD_PAD * 2,
    maxCardH: FEED_CARD_H - FEED_CARD_PAD * 2,
    lockPosterRatio: true,
  });
}

/** @deprecated Prefer buildInstagramStoryCardPng — kept name clarity for callers. */
export async function buildInstagramStoryCardJpeg(
  event: Event,
  locale: Locale,
  origin = SITE_URL,
): Promise<Buffer> {
  return buildInstagramStoryCardPng(event, locale, origin);
}
