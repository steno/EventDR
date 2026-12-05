import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { parseEventIdInput, withoutLiveHiddenIds } from "./live-hidden-events";
import type { Event } from "./types";

describe("parseEventIdInput", () => {
  it("accepts bare ids", () => {
    assert.equal(parseEventIdInput("  foo-bar  "), "foo-bar");
  });

  it("parses locale event URLs", () => {
    assert.equal(
      parseEventIdInput("https://pop-event.com/en/event/latin-disco-welcome"),
      "latin-disco-welcome",
    );
    assert.equal(
      parseEventIdInput("/es/event/cremo-martes-de-karaoke"),
      "cremo-martes-de-karaoke",
    );
  });
});

describe("withoutLiveHiddenIds", () => {
  it("drops matching ids", () => {
    const events = [
      { id: "keep" },
      { id: "drop" },
    ] as Event[];
    const filtered = withoutLiveHiddenIds(events, new Set(["drop"]));
    assert.deepEqual(
      filtered.map((e) => e.id),
      ["keep"],
    );
  });
});
