import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  CARD_W,
  FEED_CARD_H,
  FEED_CARD_PAD,
  FEED_CARD_W,
  IMAGE_H,
  POSTER_RATIO_H,
  POSTER_RATIO_W,
  flyerCoverAnchorFromObjectPosition,
  flyerCoverBiasFromObjectPosition,
  posterCardSize,
} from "./instagram-story-card-layout";

describe("posterCardSize", () => {
  it("matches posted feed frame: 72 side pad, 3:4 cream → ~96 top/bottom", () => {
    assert.equal(FEED_CARD_W, 1080);
    assert.equal(FEED_CARD_H, 1440);
    assert.equal(FEED_CARD_W * POSTER_RATIO_H, FEED_CARD_H * POSTER_RATIO_W);
    assert.equal(FEED_CARD_PAD, 72);
    assert.equal(IMAGE_H, Math.round((CARD_W * POSTER_RATIO_H) / POSTER_RATIO_W));

    const feed = posterCardSize(
      FEED_CARD_W - FEED_CARD_PAD * 2,
      FEED_CARD_H - FEED_CARD_PAD * 2,
    );
    assert.equal(feed.width, 936);
    assert.equal(feed.height, 1248);
    assert.equal(feed.width * POSTER_RATIO_H, feed.height * POSTER_RATIO_W);
    const sidePad = Math.round((FEED_CARD_W - feed.width) / 2);
    const vertPad = Math.round((FEED_CARD_H - feed.height) / 2);
    assert.equal(sidePad, 72);
    assert.equal(vertPad, 96);

    const story = posterCardSize(CARD_W, IMAGE_H);
    assert.deepEqual(story, { width: CARD_W, height: IMAGE_H });
    assert.equal(story.width * POSTER_RATIO_H, story.height * POSTER_RATIO_W);
  });

  it("fits inside a short max box without breaking 3:4", () => {
    const size = posterCardSize(900, 1000);
    assert.ok(size.width <= 900);
    assert.ok(size.height <= 1000);
    assert.equal(size.width * POSTER_RATIO_H, size.height * POSTER_RATIO_W);
  });
});

describe("flyerCoverAnchorFromObjectPosition", () => {
  it("maps object-top and bare defaults to top", () => {
    assert.equal(flyerCoverAnchorFromObjectPosition("object-top"), "top");
    assert.equal(flyerCoverAnchorFromObjectPosition(undefined), "top");
    assert.equal(flyerCoverAnchorFromObjectPosition(""), "top");
  });

  it("maps object-center to centre", () => {
    assert.equal(
      flyerCoverAnchorFromObjectPosition("object-center"),
      "centre",
    );
  });

  it("maps percent object-position toward the focal band", () => {
    assert.equal(
      flyerCoverAnchorFromObjectPosition("object-[50%_42%]"),
      "centre",
    );
    assert.equal(
      flyerCoverAnchorFromObjectPosition("object-[50%_20%]"),
      "top",
    );
  });
});

describe("flyerCoverBiasFromObjectPosition", () => {
  it("keeps exact percent object-position for IG cover crops", () => {
    assert.deepEqual(flyerCoverBiasFromObjectPosition("object-[50%_55%]"), {
      x: 0.5,
      y: 0.55,
    });
    assert.deepEqual(flyerCoverBiasFromObjectPosition("object-[50%_38%]"), {
      x: 0.5,
      y: 0.38,
    });
  });

  it("maps named anchors to edge or centre bias", () => {
    assert.deepEqual(flyerCoverBiasFromObjectPosition("object-top"), {
      x: 0.5,
      y: 0,
    });
    assert.deepEqual(flyerCoverBiasFromObjectPosition(undefined), {
      x: 0.5,
      y: 0,
    });
  });
});
