import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import path from "node:path";
import { describe, it } from "node:test";
import sharp from "sharp";
import type { Event } from "./types";
import {
  FEED_CARD_H,
  FEED_CARD_W,
  buildInstagramFeedCardJpeg,
} from "./instagram-story-card-server";
import { FEED_CARD_PAD } from "./instagram-story-card-layout";

describe("buildInstagramFeedCardJpeg", () => {
  it("renders a 4:5 flyer-only card", async () => {
    const jpeg = await buildInstagramFeedCardJpeg(
      {
        id: "card-test",
        title: "BandItalia Aperitivo",
        description: "Test event",
        date: "2026-10-06",
        location: "Cabarete",
        category: "music",
        format: "physical",
        sourceType: "seed",
        status: "approved",
      } as Event,
      "en",
    );
    const meta = await sharp(jpeg).metadata();
    assert.equal(meta.format, "jpeg");
    assert.equal(meta.width, FEED_CARD_W);
    assert.equal(meta.height, FEED_CARD_H);
    assert.ok((meta.size ?? 0) > 5_000);
  });

  it("embeds a flyer fetched from origin across the cream card", async () => {
    const flyerPath = path.join(
      process.cwd(),
      "public/events/latin-disco-semaforo-yeffrey-estrella-2026-11-20.jpg",
    );
    const flyer = readFileSync(flyerPath);
    const server = createServer((req, res) => {
      if (req.url?.includes("latin-disco")) {
        res.writeHead(200, { "Content-Type": "image/jpeg" });
        res.end(flyer);
        return;
      }
      res.writeHead(404);
      res.end();
    });
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    const { port } = server.address() as AddressInfo;
    const origin = `http://127.0.0.1:${port}`;

    try {
      const jpeg = await buildInstagramFeedCardJpeg(
        {
          id: "latin-disco-semaforo-yeffrey-estrella-2026-11-20",
          title: "Latin Disco Club Semaforo Party",
          description: "Test flyer embed",
          date: "2026-11-20",
          location: "Sosúa",
          imageUrl: "/events/latin-disco-semaforo-yeffrey-estrella-2026-11-20.jpg",
          category: "parties",
          format: "physical",
          sourceType: "seed",
          status: "approved",
        } as Event,
        "en",
        origin,
      );

      const meta = await sharp(jpeg).metadata();
      assert.equal(meta.width, FEED_CARD_W);
      assert.equal(meta.height, FEED_CARD_H);
      // Cream-only cards are tiny; a real flyer still compresses much larger.
      assert.ok(
        (meta.size ?? 0) > 40_000,
        `expected embedded flyer bytes, got size=${meta.size}`,
      );

      const cardH = FEED_CARD_H - FEED_CARD_PAD * 2;
      assert.ok(cardH > 1100, `expected tall flyer card, got cardH=${cardH}`);
    } finally {
      await new Promise<void>((resolve, reject) => {
        server.close((err) => (err ? reject(err) : resolve()));
      });
    }
  });

  it("uses an ivory field for a white typography flyer", async () => {
    const flyer = await sharp({
      create: {
        width: 600,
        height: 800,
        channels: 3,
        background: { r: 252, g: 252, b: 252 },
      },
    })
      .composite([
        {
          input: await sharp({
            create: {
              width: 40,
              height: 40,
              channels: 3,
              background: { r: 200, g: 40, b: 40 },
            },
          })
            .png()
            .toBuffer(),
          top: 80,
          left: 280,
        },
      ])
      .jpeg()
      .toBuffer();

    const server = createServer((req, res) => {
      if (req.url?.includes("white-flyer")) {
        res.writeHead(200, { "Content-Type": "image/jpeg" });
        res.end(flyer);
        return;
      }
      res.writeHead(404);
      res.end();
    });
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    const { port } = server.address() as AddressInfo;
    const origin = `http://127.0.0.1:${port}`;

    try {
      const jpeg = await buildInstagramFeedCardJpeg(
        {
          id: "white-flyer-field-test",
          title: "White Field Test",
          description: "Ivory sample",
          date: "2026-12-01",
          location: "Puerto Plata",
          imageUrl: "/events/white-flyer.jpg",
          category: "parties",
          format: "physical",
          sourceType: "seed",
          status: "approved",
        } as Event,
        "en",
        origin,
      );

      const { data } = await sharp(jpeg)
        .extract({ left: 4, top: 4, width: 1, height: 1 })
        .raw()
        .toBuffer({ resolveWithObject: true });
      const r = data[0] ?? 0;
      const g = data[1] ?? 0;
      const b = data[2] ?? 0;
      // Ivory — warm light beige, not brand orange (lighter than cream contrast only).
      assert.ok(
        r > 200 && g > 190 && b > 170 && r < 252 && Math.abs(r - g) < 30,
        `expected ivory field corner, got rgb(${r},${g},${b})`,
      );
      assert.ok(
        !(r > 200 && g < 140 && b < 100),
        `did not expect orange field, got rgb(${r},${g},${b})`,
      );
    } finally {
      await new Promise<void>((resolve, reject) => {
        server.close((err) => (err ? reject(err) : resolve()));
      });
    }
  });

  it("tints the outer field from the flyer hue", async () => {
    const flyer = await sharp({
      create: {
        width: 600,
        height: 800,
        channels: 3,
        background: { r: 40, g: 90, b: 220 },
      },
    })
      .jpeg()
      .toBuffer();

    const server = createServer((req, res) => {
      if (req.url?.includes("blue-flyer")) {
        res.writeHead(200, { "Content-Type": "image/jpeg" });
        res.end(flyer);
        return;
      }
      res.writeHead(404);
      res.end();
    });
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    const { port } = server.address() as AddressInfo;
    const origin = `http://127.0.0.1:${port}`;

    try {
      const jpeg = await buildInstagramFeedCardJpeg(
        {
          id: "blue-flyer-field-test",
          title: "Blue Field Test",
          description: "Hue sample",
          date: "2026-12-01",
          location: "Cabarete",
          imageUrl: "/events/blue-flyer.jpg",
          category: "music",
          format: "physical",
          sourceType: "seed",
          status: "approved",
        } as Event,
        "en",
        origin,
      );

      const { data } = await sharp(jpeg)
        .extract({ left: 4, top: 4, width: 1, height: 1 })
        .raw()
        .toBuffer({ resolveWithObject: true });
      const r = data[0] ?? 0;
      const g = data[1] ?? 0;
      const b = data[2] ?? 0;
      assert.ok(
        b > r && b >= g,
        `expected cool field corner, got rgb(${r},${g},${b})`,
      );
    } finally {
      await new Promise<void>((resolve, reject) => {
        server.close((err) => (err ? reject(err) : resolve()));
      });
    }
  });
});
