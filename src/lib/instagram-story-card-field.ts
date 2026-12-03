import { STORY_COLORS } from "./instagram-story-card-layout";

/** Two-stop field behind the cream flyer card (matches poster-skill hue habit). */
export type StoryFieldGradient = {
  from: string;
  to: string;
};

/** Fallback when the flyer is missing or too muted — prior brand orange→rose. */
export const DEFAULT_STORY_FIELD: StoryFieldGradient = {
  from: STORY_COLORS.gradientFrom,
  to: STORY_COLORS.gradientTo,
};

/**
 * White / typography flyers: soft ivory field slightly darker than the cream
 * card (`STORY_COLORS.card` #fff7ed) so the inset still reads without orange.
 */
export const IVORY_STORY_FIELD: StoryFieldGradient = {
  from: "#f3ecdf",
  to: "#ebe2d2",
};

/** Mostly light plate → ivory field (ignore sparse gift/logo accent pixels). */
const LIGHT_PLATE_FRACTION = 0.55;

type Hsl = { h: number; s: number; l: number };

function clamp01(n: number): number {
  return Math.min(1, Math.max(0, n));
}

function rgbToHsl(r: number, g: number, b: number): Hsl {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l };

  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  switch (max) {
    case rn:
      h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6;
      break;
    case gn:
      h = ((bn - rn) / d + 2) / 6;
      break;
    default:
      h = ((rn - gn) / d + 4) / 6;
      break;
  }
  return { h: h * 360, s, l };
}

function hue2rgb(p: number, q: number, t: number): number {
  let tt = t;
  if (tt < 0) tt += 1;
  if (tt > 1) tt -= 1;
  if (tt < 1 / 6) return p + (q - p) * 6 * tt;
  if (tt < 1 / 2) return q;
  if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
  return p;
}

function hslToRgb(h: number, s: number, l: number): { r: number; g: number; b: number } {
  const hh = ((h % 360) + 360) % 360;
  const ss = clamp01(s);
  const ll = clamp01(l);
  if (ss === 0) {
    const v = Math.round(ll * 255);
    return { r: v, g: v, b: v };
  }
  const q = ll < 0.5 ? ll * (1 + ss) : ll + ss - ll * ss;
  const p = 2 * ll - q;
  const hk = hh / 360;
  return {
    r: Math.round(hue2rgb(p, q, hk + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, hk) * 255),
    b: Math.round(hue2rgb(p, q, hk - 1 / 3) * 255),
  };
}

function rgbToHex(r: number, g: number, b: number): string {
  return `#${[r, g, b]
    .map((c) => Math.min(255, Math.max(0, Math.round(c))).toString(16).padStart(2, "0"))
    .join("")}`;
}

/**
 * Poster-skill field: saturated mid-to-high lightness, two close tones in the
 * same hue family (not a photographic wash).
 */
export function storyFieldGradientFromHue(hueDeg: number): StoryFieldGradient {
  const h = ((hueDeg % 360) + 360) % 360;
  const from = hslToRgb(h, 0.84, 0.56);
  const to = hslToRgb(h, 0.78, 0.38);
  return {
    from: rgbToHex(from.r, from.g, from.b),
    to: rgbToHex(to.r, to.g, to.b),
  };
}

/**
 * Curated outer share-frame field (behind the flyer card) when auto-sampled
 * flyer hue is wrong for the night. Does not restyle the flyer itself.
 */
const STORY_FIELD_OVERRIDES: Record<string, StoryFieldGradient> = {
  // Twenty Disco Pijama Christmas — warm Christmas cardinal (more red than
  // auto orange-red). Distinct from Grand Prix / Toscana deep crimson mats.
  "twenty-disco-pijama-christmas-2026-12-04": {
    from: "#d41f48",
    to: "#8a102c",
  },
};

export function getStoryFieldOverride(
  eventId: string | undefined,
): StoryFieldGradient | undefined {
  if (!eventId) return undefined;
  return STORY_FIELD_OVERRIDES[eventId];
}

/**
 * Weighted circular hue from raw RGB(A) pixels. Skips near-white / near-black
 * and low-sat samples so skin/gray plates do not flatten the field.
 * Predominantly light / white plates → ivory (not brand orange, not sparse accents).
 */
export function storyFieldGradientFromPixels(
  data: ArrayLike<number>,
  channels: 3 | 4 = 4,
): StoryFieldGradient {
  if (channels !== 3 && channels !== 4) return DEFAULT_STORY_FIELD;
  const len = data.length;
  if (len < channels) return DEFAULT_STORY_FIELD;

  let sumSin = 0;
  let sumCos = 0;
  let weightSum = 0;
  let opaque = 0;
  let light = 0;

  for (let i = 0; i + channels - 1 < len; i += channels) {
    if (channels === 4 && (data[i + 3] ?? 255) < 32) continue;
    opaque += 1;
    const { h, s, l } = rgbToHsl(data[i]!, data[i + 1]!, data[i + 2]!);
    // Warm paper / cream counts as light even with a little gold tint.
    if (l > 0.82 && s < 0.35) light += 1;
    if (l < 0.12 || l > 0.9 || s < 0.18) continue;
    // Prefer saturated mid tones (poster field intensity).
    const weight = s * s * (1 - Math.abs(l - 0.52) * 1.4);
    if (weight <= 0) continue;
    const rad = (h * Math.PI) / 180;
    sumSin += Math.sin(rad) * weight;
    sumCos += Math.cos(rad) * weight;
    weightSum += weight;
  }

  if (opaque > 0 && light / opaque >= LIGHT_PLATE_FRACTION) {
    return IVORY_STORY_FIELD;
  }
  if (weightSum < 1e-6) return DEFAULT_STORY_FIELD;
  const hue = (Math.atan2(sumSin / weightSum, sumCos / weightSum) * 180) / Math.PI;
  return storyFieldGradientFromHue(hue);
}
