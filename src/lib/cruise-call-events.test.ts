import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  cruiseCallEventById,
  cruiseCallEventId,
  cruiseCallEventsForLocale,
  cruiseCallAshoreHref,
  cruiseCallImageFile,
  cruiseCallPlanHref,
  isCruiseCallEventId,
} from "./cruise-call-events";
import { DATED_CRUISE_CALLS } from "./cruise";

describe("cruise call events", () => {
  const dec23 = new Date("2026-12-23T16:00:00.000Z");

  it("builds today's dated calls, not weekday guesses", () => {
    const events = cruiseCallEventsForLocale("en", dec23);
    assert.deepEqual(
      events.map((event) => event.lineup?.[0]).sort(),
      ["Carnival Celebration", "Carnival Sunshine", "MSC Grandiosa"],
    );
    assert.ok(events.every((event) => event.date === "2026-12-23"));
    assert.ok(events.every((event) => isCruiseCallEventId(event.id)));
  });

  it("opens a ship page with a passenger plan link", () => {
    const call = DATED_CRUISE_CALLS.find(
      (row) => row.date === "2026-12-23" && row.ship === "MSC Grandiosa",
    );
    assert.ok(call);
    const event = cruiseCallEventById(cruiseCallEventId(call!), "en");
    assert.equal(event?.venueSlug, "taino-bay");
    assert.match(event?.title ?? "", /MSC Grandiosa at Taino Bay/);
    assert.equal(
      cruiseCallPlanHref("en", event!.id),
      "/en/cruise/taino-bay?allAboard=16:30",
    );
    assert.equal(
      cruiseCallAshoreHref("en", event!.id),
      "/en/venue/fortaleza-san-felipe",
    );
    assert.equal(event?.time, "8:00 AM – 5:00 PM");
    assert.equal(
      cruiseCallEventsForLocale("es", dec23).find((row) =>
        row.id.includes("msc-grandiosa"),
      )?.time,
      "8:00 AM – 5:00 PM",
    );
  });

  it("keeps past dated calls only when includePast is set", () => {
    const todayOnly = cruiseCallEventsForLocale("en", dec23);
    const withPast = cruiseCallEventsForLocale("en", dec23, {
      includePast: true,
    });
    assert.ok(todayOnly.every((event) => event.date === "2026-12-23"));
    assert.ok(withPast.some((event) => event.date < "2026-12-23"));
    assert.ok(withPast.every((event) => event.date <= "2026-12-23"));
    assert.ok(withPast.length > todayOnly.length);
  });

  it("uses a named ship photo, and the generic fallback only when none exists", () => {
    const call = DATED_CRUISE_CALLS.find(
      (row) => row.date === "2026-12-23" && row.ship === "MSC Grandiosa",
    );
    assert.ok(call);
    assert.match(
      cruiseCallEventById(cruiseCallEventId(call!), "en")?.imageUrl ?? "",
      /cruise-ship-msc-grandiosa/,
    );
    const amber = DATED_CRUISE_CALLS.find(
      (row) => row.date === "2026-12-23" && row.ship === "Carnival Sunshine",
    );
    assert.ok(amber);
    assert.equal(
      cruiseCallAshoreHref("en", cruiseCallEventId(amber!)),
      "/en/venue/playa-cofresi",
    );
    const other = DATED_CRUISE_CALLS.find((row) => row.ship === "Norwegian Aqua");
    assert.ok(other);
    assert.match(
      cruiseCallEventById(cruiseCallEventId(other!), "en")?.imageUrl ?? "",
      /cruise-ship-norwegian-aqua/,
    );
    assert.equal(cruiseCallImageFile("Unlisted Ship"), "cruise-ship-generic.jpg");
  });
});
