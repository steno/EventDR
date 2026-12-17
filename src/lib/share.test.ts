import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildEventShareCaption,
  buildInstagramClipboardText,
  buildInstagramVenueClipboardText,
  buildVenueShareCaption,
  buildWhatsAppShareMessage,
  buildWhatsAppVenueShareMessage,
  getShareUrl,
  getVenueShareUrl,
  isExternalSharePlatform,
} from "./share";
import type { Event, Venue } from "./types";

const sample: Event = {
  id: "allison-sade-aura-2026-09-17",
  title: "Allison Sade at Aura",
  description:
    "Long body with https://instagram.com/someone that must not lead WhatsApp's preview.",
  date: "2026-09-17",
  time: "8:00 PM",
  location: "Cabarete",
  category: "concert",
  format: "physical",
};

describe("buildWhatsAppShareMessage", () => {
  it("puts the canonical event URL first so WhatsApp previews POP", () => {
    const message = buildWhatsAppShareMessage(sample, "en");
    assert.match(
      message,
      /^https:\/\/pop-event\.com\/en\/event\/allison-sade-aura-2026-09-17\?wa=2\n\n/,
    );
    assert.doesNotMatch(message, /instagram\.com/);
    assert.equal(message.includes(sample.title), true);
  });
});

describe("getShareUrl(whatsapp)", () => {
  it("encodes the URL-first WhatsApp message", () => {
    const href = getShareUrl("whatsapp", sample, "en");
    assert.ok(href);
    assert.equal(href.startsWith("https://wa.me/?text="), true);
    const text = decodeURIComponent(href.slice("https://wa.me/?text=".length));
    assert.equal(text, buildWhatsAppShareMessage(sample, "en"));
  });
});

describe("buildEventShareCaption", () => {
  it("omits the long description", () => {
    const caption = buildEventShareCaption(sample, "en");
    assert.equal(caption.includes(sample.description), false);
    assert.equal(caption.includes(sample.title), true);
  });
});

describe("instagram share", () => {
  it("has no web sharer URL", () => {
    assert.equal(getShareUrl("instagram", sample, "en"), null);
    assert.equal(isExternalSharePlatform("instagram"), true);
  });

  it("copies a structured Instagram caption from the event", () => {
    const clipboard = buildInstagramClipboardText(sample, "en");
    assert.match(clipboard, /^Allison Sade at Aura/);
    assert.match(clipboard, /Long body with https:\/\/instagram\.com\/someone/);
    assert.match(clipboard, /• 8pm/);
    assert.match(clipboard, /• Cabarete/);
  });

  it("falls back to the title when description is empty", () => {
    const clipboard = buildInstagramClipboardText(
      { ...sample, description: "  " },
      "en",
    );
    assert.match(clipboard, /^Allison Sade at Aura/);
    assert.match(clipboard, /• 8pm/);
  });

  it("does not put the long description in the Web Share text field", () => {
    // Regression: navigator.share({ files, text: description }) kills the
    // iOS/Safari sheet. Clipboard caption and share `text` must stay separate.
    const clipboard = buildInstagramClipboardText(sample, "en");
    assert.match(clipboard, /Long body with/);
    assert.notEqual(
      clipboard,
      "https://pop-event.com/en/event/allison-sade-aura-2026-09-17",
    );
  });
});

const sampleVenue: Pick<Venue, "slug" | "name" | "city" | "description"> = {
  slug: "aura-cabarete",
  name: "Aura",
  city: "Cabarete",
  description: "Beachfront club with a late dance floor.",
};

describe("venue share", () => {
  it("puts the canonical venue URL first for WhatsApp", () => {
    const message = buildWhatsAppVenueShareMessage(sampleVenue, "en");
    assert.match(
      message,
      /^https:\/\/pop-event\.com\/en\/venue\/aura-cabarete\?wa=2\n\n/,
    );
    assert.equal(message.includes(sampleVenue.name), true);
    assert.equal(message.includes(sampleVenue.city), true);
  });

  it("encodes the URL-first WhatsApp venue message", () => {
    const href = getVenueShareUrl("whatsapp", sampleVenue, "en");
    assert.ok(href);
    assert.equal(href.startsWith("https://wa.me/?text="), true);
    const text = decodeURIComponent(href.slice("https://wa.me/?text=".length));
    assert.equal(text, buildWhatsAppVenueShareMessage(sampleVenue, "en"));
  });

  it("keeps venue captions short", () => {
    assert.equal(buildVenueShareCaption(sampleVenue), "Aura\nCabarete");
    assert.equal(
      buildVenueShareCaption(sampleVenue).includes(sampleVenue.description),
      false,
    );
  });

  it("copies venue description for Instagram caption", () => {
    assert.equal(
      buildInstagramVenueClipboardText(sampleVenue),
      sampleVenue.description,
    );
    assert.equal(
      buildInstagramVenueClipboardText({
        name: "Aura",
        description: "  ",
      }),
      "Aura",
    );
  });
});
