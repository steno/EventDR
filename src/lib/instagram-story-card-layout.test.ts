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
  posterCardSize,
} from "./instagram-story-card-layout";

describe("posterCardSize", () => {
  it("locks feed and story slots to 3:4 with field padding", () => {
    assert.equal(FEED_CARD_W, 1080);
    assert.equal(FEED_CARD_H, 1440);
    assert.equal(IMAGE_H, Math.round((CARD_W * POSTER_RATIO_H) / POSTER_RATIO_W));
    assert.ok(FEED_CARD_PAD >= 72, "field frame should stay visible");

    const feed = posterCardSize(
      FEED_CARD_W - FEED_CARD_PAD * 2,
      FEED_CARD_H - FEED_CARD_PAD * 2,
    );
    assert.equal(feed.width * POSTER_RATIO_H, feed.height * POSTER_RATIO_W);
    assert.ok(
      feed.width < FEED_CARD_W - FEED_CARD_PAD,
      "poster must leave field color on the sides",
    );
    assert.ok(
      feed.height < FEED_CARD_H - FEED_CARD_PAD,
      "poster must leave field color top/bottom",
    );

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
