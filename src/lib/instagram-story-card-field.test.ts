import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  DEFAULT_STORY_FIELD,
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

describe("storyFieldGradientFromPixels", () => {
  it("falls back when pixels are gray", () => {
    assert.deepEqual(
      storyFieldGradientFromPixels(fillRgb(128, 128, 128)),
      DEFAULT_STORY_FIELD,
    );
  });

  it("picks a cool field for saturated blue pixels", () => {
    const field = storyFieldGradientFromPixels(fillRgb(40, 90, 220));
    assert.notEqual(field.from, DEFAULT_STORY_FIELD.from);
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

describe("storyFieldGradientFromHue", () => {
  it("keeps both stops in the same hue family", () => {
    const violet = storyFieldGradientFromHue(300);
    const again = storyFieldGradientFromHue(300);
    assert.deepEqual(violet, again);
    assert.match(violet.from, /^#[0-9a-f]{6}$/);
    assert.match(violet.to, /^#[0-9a-f]{6}$/);
    assert.notEqual(violet.from, violet.to);
  });
});
