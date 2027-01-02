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
 * White / typography flyers: cool paper mist behind the cream card — never
 * beige / taupe / “editorial” brown (poster + spotlight: no earth mats).
 */
export const IVORY_STORY_FIELD: StoryFieldGradient = {
  from: "#eef2f7",
  to: "#dce3ec",
};

/** Mostly light plate → cool paper field (ignore sparse gift/logo accent pixels). */
const LIGHT_PLATE_FRACTION = 0.55;

/** Dark / gray plates with no strong accent → stone mat, never brand orange. */
export const ANTHRACITE_STORY_FIELD: StoryFieldGradient = {
  from: "#3a3f44",
  to: "#1c2024",
};

/** Sample grid used by server + Share cards. Larger than 48 so gold type survives. */
export const STORY_FIELD_SAMPLE_SIZE = 96;

/**
 * Olive drab / khaki — never as the outer share mat.
 * Vivid gold, amber, orange, and fire-red stay in their own hue so each
 * flyer keeps a unique mat (do not collapse warm plates onto brand coral).
 */
export function sanitizeStoryFieldHue(hueDeg: number): number {
  const h = ((hueDeg % 360) + 360) % 360;
  // Olive drab / khaki → emerald
  if (h >= 55 && h < 85) return 152;
  return h;
}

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
 * same hue family (not a photographic wash). Earth hues are sanitized first.
 */
export function storyFieldGradientFromHue(hueDeg: number): StoryFieldGradient {
  const raw = ((hueDeg % 360) + 360) % 360;
  const h = sanitizeStoryFieldHue(raw);
  // Vivid gold / amber / warm orange keeps a lifted dark stop so it stays
  // gold, not chocolate.
  const darkL = raw >= 32 && raw < 55 ? 0.46 : 0.38;
  const from = hslToRgb(h, 0.84, 0.56);
  const to = hslToRgb(h, 0.78, darkL);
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
  // Fortaleza Noche Larga Navidad — deep night-ocean navy from the flyer
  // water/frame (not bright cyan; auto would pull warm fort lights).
  "fortaleza-san-felipe-noche-larga-museos-navidad-2026-12-04": {
    from: "#002444",
    to: "#00142c",
  },
  // Chameleon Mañanitas Kreizy K — snow/white Christmas plate; auto pulls
  // holly/RSVP red for the outer mat. Cool paper mist fits the flyer.
  "chameleon-mananitas-kreizy-k-2026-12-05": IVORY_STORY_FIELD,
  // AquaGym Costambar swim classes — brighter pool-blue share mat (auto sample
  // #31bced → #1585ac read dull teal; push a luminous electric azure).
  "aquagym-costambar-swim-classes": {
    from: "#2fd6ff",
    to: "#0f8fe8",
  },
  // Latin Disco Hot Night GOGO — fiery nightclub hot-red share mat (not the
  // Christmas cardinal on Twenty Pijama; flyer stays the original plate).
  "disco-club-hot-night-gogo-2026-12-10": {
    from: "#ff1f35",
    to: "#b00818",
  },
  // Sea Horse Holiday Night Market — holly green from the flyer border.
  // Auto sampling remaps the warm golds to the shared coral field.
  "sea-horse-holiday-night-market-2026-12-12": {
    from: "#1eb859",
    to: "#0f6a32",
  },
  // Casa de Arte Dos Corazones — bright sweater orange from the choir plate
  // (auto falls to brand orange→rose; lock the knit-orange stop pair).
  "casa-arte-sosua-dos-corazones-2026-12-15": {
    from: "#f8720c",
    to: "#c2410c",
  },
  // Latin Disco La Fucking Vibra 2 — brushed chrome + charcoal (black/grey
  // plate skips sampling → brand orange; match suit/metal greys instead).
  "disco-club-la-fucking-vibra-2-2026-12-15": {
    from: "#9a9590",
    to: "#1c1b1b",
  },
  // Ambar NECRO — all-black plate; auto sampling skips black and falls to
  // brand orange. Dark anthracite share mat (user pick).
  "ambar-lounge-necro-2026-12-19": {
    from: "#3a3f44",
    to: "#1c2024",
  },
  // Mecla'o Aniversario #9 — match the SAB 19 gold gradient on the flyer
  // (highlight #ffd85f → deep gold #d27c0f). Auto sampling remaps amber hues.
  "meclao-aniversario-9-chris-plasencia-2026-12-19": {
    from: "#ffd85f",
    to: "#d27c0f",
  },
  // Toscana Una Noche Típica — black plate skips sampling → brand orange.
  // Match the Toscana logo gold gradient (highlight #f9c33d → deep gold #b56e04).
  "toscana-nightclub-jacob-henriquez-2026-12-19": {
    from: "#f9c33d",
    to: "#b56e04",
  },
  // Five Star Liquor Domingo — user pick: hot red share mat from the flyer smoke
  // (black plate would otherwise skip sampling and fall to brand orange).
  "five-star-liquor-mambo-monarka-2026-12-20": {
    from: "#e01828",
    to: "#8a0a14",
  },
  // Hard Rock Nick & Ken — anthracite share mat (user pick). Dark stone plate
  // would otherwise skip sampling and fall to brand orange.
  "hard-rock-nick-ken-2026-12-26": {
    from: "#3a3f44",
    to: "#1c2024",
  },
  // Green One Mitch López — gold share mat from the MITCH lettering (user pick).
  "green-one-mitch-lopez-2026-12-26": {
    from: "#e0b84a",
    to: "#a67c12",
  },
  // D' Monchi Noche de Soltera — sunlit yellow share mat matching the poster's
  // gold/yellow highlights and SOLTERA lettering (auto sampling remaps warm
  // amber hues to coral-red).
  "d-monchi-noche-de-soltera-2026-12-28": {
    from: "#f7dc52",
    to: "#d19d16",
  },
};

export function getStoryFieldOverride(
  eventId: string | undefined,
): StoryFieldGradient | undefined {
  if (!eventId) return undefined;
  return STORY_FIELD_OVERRIDES[eventId];
}

type HueSample = { h: number; weight: number };

function circularHue(samples: HueSample[]): { hue: number; weight: number } | null {
  let sumSin = 0;
  let sumCos = 0;
  let weightSum = 0;
  for (const sample of samples) {
    const rad = (sample.h * Math.PI) / 180;
    sumSin += Math.sin(rad) * sample.weight;
    sumCos += Math.cos(rad) * sample.weight;
    weightSum += sample.weight;
  }
  if (weightSum < 1e-6) return null;
  const hue = (Math.atan2(sumSin / weightSum, sumCos / weightSum) * 180) / Math.PI;
  return { hue, weight: weightSum };
}

/** Dull wood / dirt / olive mud — skip. Vivid gold, flame, neon stay. */
function isMuddyEarth(h: number, s: number, l: number): boolean {
  if (h >= 55 && h < 85 && s < 0.45) return true;
  if (h >= 15 && h < 38 && s < 0.42 && l < 0.52) return true;
  return false;
}

/**
 * Weighted circular hue from raw RGB(A) pixels. Skips near-white / near-black
 * and low-sat samples so skin/gray plates do not flatten the field.
 * Predominantly light / white plates → cool paper mist.
 * Dark gray plates with no strong accent → anthracite.
 * Warm gold / orange / red plates keep their own hue (unique live mats).
 */
export function storyFieldGradientFromPixels(
  data: ArrayLike<number>,
  channels: 3 | 4 = 4,
): StoryFieldGradient {
  if (channels !== 3 && channels !== 4) return DEFAULT_STORY_FIELD;
  const len = data.length;
  if (len < channels) return DEFAULT_STORY_FIELD;

  const vivid: HueSample[] = [];
  const accents: HueSample[] = [];
  let opaque = 0;
  let light = 0;
  let gray = 0;

  for (let i = 0; i + channels - 1 < len; i += channels) {
    if (channels === 4 && (data[i + 3] ?? 255) < 32) continue;
    opaque += 1;
    const { h, s, l } = rgbToHsl(data[i]!, data[i + 1]!, data[i + 2]!);
    // Warm paper / cream counts as light even with a little gold tint.
    if (l > 0.82 && s < 0.35) light += 1;
    if (s < 0.18) gray += 1;
    if (l < 0.1 || l > 0.92 || s < 0.2) continue;
    if (isMuddyEarth(h, s, l)) continue;
    const weight = s * s * (0.4 + l);
    if (weight <= 0) continue;
    vivid.push({ h, weight });
    if (s >= 0.4 && l >= 0.42) {
      accents.push({ h, weight: s * s * l * 2 });
    }
  }

  if (opaque > 0 && light / opaque >= LIGHT_PLATE_FRACTION) {
    return IVORY_STORY_FIELD;
  }

  const grayPlate = opaque > 0 && gray / opaque >= 0.62;
  const accent = circularHue(accents);
  const main = circularHue(vivid);
  // Dark club / stone plates: use bright lettering or neon when it is strong
  // enough; otherwise a stone mat rather than the shared brand orange.
  if (grayPlate) {
    if (accent && accents.length >= Math.max(24, opaque * 0.03)) {
      return storyFieldGradientFromHue(accent.hue);
    }
    if (!main || main.weight < 8) return ANTHRACITE_STORY_FIELD;
  }

  const picked = accent && accent.weight >= (main?.weight ?? 0) * 0.35
    ? accent
    : main;
  if (!picked) {
    return grayPlate || gray / Math.max(opaque, 1) >= 0.45
      ? ANTHRACITE_STORY_FIELD
      : DEFAULT_STORY_FIELD;
  }
  return storyFieldGradientFromHue(picked.hue);
}
