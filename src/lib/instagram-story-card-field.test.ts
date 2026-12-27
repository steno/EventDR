import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  DEFAULT_STORY_FIELD,
  IVORY_STORY_FIELD,
  getStoryFieldOverride,
  sanitizeStoryFieldHue,
  storyFieldGradientFromHue,
  storyFieldGradientFromPixels,
} from "./instagram-story-card-field";

function fillRgb(
  r: number,
  g: number,
  b: number,
  count = 64,
): Uint8ClampedArray {
  const data = new Uint8ClampedArray(count * 4);
  for (let i = 0; i < count; i++) {
    const o = i * 4;
    data[o] = r;
    data[o + 1] = g;
    data[o + 2] = b;
    data[o + 3] = 255;
  }
  return data;
}

/** Mostly white plate with a few saturated accent pixels (gift icons, etc.). */
function whiteWithSparseAccents(): Uint8ClampedArray {
  const count = 64;
  const data = new Uint8ClampedArray(count * 4);
  for (let i = 0; i < count; i++) {
    const o = i * 4;
    const accent = i < 6;
    data[o] = accent ? 200 : 250;
    data[o + 1] = accent ? 40 : 250;
    data[o + 2] = accent ? 40 : 250;
    data[o + 3] = 255;
  }
  return data;
}

describe("storyFieldGradientFromPixels", () => {
  it("falls back when pixels are gray", () => {
    assert.deepEqual(
      storyFieldGradientFromPixels(fillRgb(128, 128, 128)),
      DEFAULT_STORY_FIELD,
    );
  });

  it("uses cool paper mist for a white / paper flyer", () => {
    assert.deepEqual(
      storyFieldGradientFromPixels(fillRgb(250, 250, 250)),
      IVORY_STORY_FIELD,
    );
  });

  it("keeps cool paper mist when a white flyer has sparse red accents", () => {
    assert.deepEqual(
      storyFieldGradientFromPixels(whiteWithSparseAccents()),
      IVORY_STORY_FIELD,
    );
  });

  it("does not let muddy brown pixels own the share mat", () => {
    // Chocolate / dung brown — must not become a brown field.
    const field = storyFieldGradientFromPixels(fillRgb(92, 58, 28));
    assert.deepEqual(field, DEFAULT_STORY_FIELD);
  });

  it("picks a cool field for saturated blue pixels", () => {
    const field = storyFieldGradientFromPixels(fillRgb(40, 90, 220));
    assert.notEqual(field.from, DEFAULT_STORY_FIELD.from);
    assert.notEqual(field.from, IVORY_STORY_FIELD.from);
    // Blue-ish hex: G and B dominate over R on the light stop.
    const from = field.from.replace("#", "");
    const r = Number.parseInt(from.slice(0, 2), 16);
    const g = Number.parseInt(from.slice(2, 4), 16);
    const b = Number.parseInt(from.slice(4, 6), 16);
    assert.ok(b > r, `expected cool field, got ${field.from}`);
    assert.ok(b >= g, `expected blue-leaning field, got ${field.from}`);
  });

  it("picks a green field for saturated green pixels", () => {
    const field = storyFieldGradientFromPixels(fillRgb(30, 180, 70));
    const from = field.from.replace("#", "");
    const r = Number.parseInt(from.slice(0, 2), 16);
    const g = Number.parseInt(from.slice(2, 4), 16);
    const b = Number.parseInt(from.slice(4, 6), 16);
    assert.ok(g > r && g > b, `expected green field, got ${field.from}`);
  });
});

describe("sanitizeStoryFieldHue", () => {
  it("remaps shit-brown / terracotta into coral-rose", () => {
    assert.equal(sanitizeStoryFieldHue(28), 8);
    assert.equal(sanitizeStoryFieldHue(36), 8);
  });

  it("remaps olive drab into emerald", () => {
    assert.equal(sanitizeStoryFieldHue(70), 152);
  });

  it("leaves blues and violets alone", () => {
    assert.equal(sanitizeStoryFieldHue(210), 210);
    assert.equal(sanitizeStoryFieldHue(300), 300);
  });
});

describe("storyFieldGradientFromHue", () => {
  it("keeps both stops in the same hue family", () => {
    const violet = storyFieldGradientFromHue(300);
    const again = storyFieldGradientFromHue(300);
    assert.deepEqual(violet, again);
    assert.match(violet.from, /^#[0-9a-f]{6}$/);
    assert.match(violet.to, /^#[0-9a-f]{6}$/);
    assert.notEqual(violet.from, violet.to);
  });

  it("never emits a muddy brown share mat from earth hues", () => {
    const field = storyFieldGradientFromHue(28);
    const from = field.from.replace("#", "");
    const to = field.to.replace("#", "");
    const fr = Number.parseInt(from.slice(0, 2), 16);
    const fg = Number.parseInt(from.slice(2, 4), 16);
    const fb = Number.parseInt(from.slice(4, 6), 16);
    const tr = Number.parseInt(to.slice(0, 2), 16);
    const tg = Number.parseInt(to.slice(2, 4), 16);
    const tb = Number.parseInt(to.slice(4, 6), 16);
    // Coral-rose: red leads; green is not a brown companion (g ≉ r*0.6).
    assert.ok(fr > fg && fr > fb, `expected coral-rose light stop, got ${field.from}`);
    assert.ok(tr > tg && tr > tb, `expected coral-rose dark stop, got ${field.to}`);
    assert.ok(fg / fr < 0.72, `light stop still reads brownish, got ${field.from}`);
    assert.ok(tg / tr < 0.72, `dark stop still reads brownish, got ${field.to}`);
  });
});

describe("getStoryFieldOverride", () => {
  it("forces Christmas cardinal share mat for Twenty Disco pijama", () => {
    const field = getStoryFieldOverride(
      "twenty-disco-pijama-christmas-2026-12-04",
    );
    assert.ok(field);
    assert.equal(field.from, "#d41f48");
    assert.equal(field.to, "#8a102c");
    assert.equal(getStoryFieldOverride("other-event"), undefined);
  });

  it("forces deep night-ocean navy for Fortaleza Noche Larga Navidad", () => {
    const field = getStoryFieldOverride(
      "fortaleza-san-felipe-noche-larga-museos-navidad-2026-12-04",
    );
    assert.ok(field);
    assert.equal(field.from, "#002444");
    assert.equal(field.to, "#00142c");
  });

  it("forces cool paper mist for Chameleon Mañanitas Kreizy K", () => {
    const field = getStoryFieldOverride(
      "chameleon-mananitas-kreizy-k-2026-12-05",
    );
    assert.ok(field);
    assert.equal(field.from, IVORY_STORY_FIELD.from);
    assert.equal(field.to, IVORY_STORY_FIELD.to);
  });

  it("forces hot-red share mat for Latin Disco Hot Night GOGO", () => {
    const field = getStoryFieldOverride(
      "disco-club-hot-night-gogo-2026-12-10",
    );
    assert.ok(field);
    assert.equal(field.from, "#ff1f35");
    assert.equal(field.to, "#b00818");
  });

  it("forces sweater-orange share mat for Casa de Arte Dos Corazones", () => {
    const field = getStoryFieldOverride(
      "casa-arte-sosua-dos-corazones-2026-12-15",
    );
    assert.ok(field);
    assert.equal(field.from, "#f8720c");
    assert.equal(field.to, "#c2410c");
  });

  it("forces chrome-grey share mat for Latin Disco La Fucking Vibra 2", () => {
    const field = getStoryFieldOverride(
      "disco-club-la-fucking-vibra-2-2026-12-15",
    );
    assert.ok(field);
    assert.equal(field.from, "#9a9590");
    assert.equal(field.to, "#1c1b1b");
  });

  it("forces Toscana logo-gold share mat for Una Noche Típica Jacob", () => {
    const field = getStoryFieldOverride(
      "toscana-nightclub-jacob-henriquez-2026-12-19",
    );
    assert.ok(field);
    assert.equal(field.from, "#f9c33d");
    assert.equal(field.to, "#b56e04");
  });

  it("forces hot-red share mat for Five Star Liquor Domingo", () => {
    const field = getStoryFieldOverride(
      "five-star-liquor-mambo-monarka-2026-12-20",
    );
    assert.ok(field);
    assert.equal(field.from, "#e01828");
    assert.equal(field.to, "#8a0a14");
  });

  it("forces sunlit yellow share mat for D' Monchi Noche de Soltera", () => {
    const field = getStoryFieldOverride(
      "d-monchi-noche-de-soltera-2026-12-28",
    );
    assert.ok(field);
    assert.equal(field.from, "#f7dc52");
    assert.equal(field.to, "#d19d16");
  });
});
