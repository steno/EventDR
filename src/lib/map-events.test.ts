import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildCruiseCallMapPins,
  buildCruiseLoopMapPins,
  buildMapPins,
  eventsWithMapPins,
  filterMapEvents,
  loopPinId,
  mapWhenForVenueDeepLink,
  adjacentMapPin,
  nearestMapPin,
  slimEventsForMap,
  venueOnlyPinId,
  withVenueDeepLinkPin,
} from "./map-events";
import type { Event } from "./types";
import { cruiseCallEventsForLocale } from "./cruise-call-events";
import { CRUISE_PORTS } from "./cruise";

function event(partial: Partial<Event> & Pick<Event, "id" | "title">): Event {
  return {
    description: "",
    date: "2026-10-07",
    location: "Sosúa",
    category: "music",
    format: "physical",
    ...partial,
  };
}

describe("map-events", () => {
  it("keeps only events with resolvable coordinates", () => {
    const withPin = event({
      id: "a",
      title: "Live",
      lat: 19.76,
      lng: -70.51,
    });
    const digital = event({
      id: "b",
      title: "Stream",
      format: "digital",
      lat: 19.76,
      lng: -70.51,
    });
    const noPin = event({
      id: "c",
      title: "Mystery",
      venueSlug: undefined,
      location: "Somewhere else",
    });

    const pinned = eventsWithMapPins([withPin, digital, noPin]);
    assert.equal(pinned.length, 1);
    assert.equal(pinned[0]?.id, "a");
  });

  it("strips list-search fields unused on the map", () => {
    const slim = slimEventsForMap([
      event({
        id: "a",
        title: "Live",
        lat: 19.76,
        lng: -70.51,
        searchText: "heavy index",
        lineup: ["DJ"],
        participants: ["A"],
        imageUrl: "/events/a.jpg",
      }),
    ]);
    assert.equal(slim[0]?.imageUrl, "/events/a.jpg");
    assert.equal(slim[0]?.searchText, undefined);
    assert.deepEqual(slim[0]?.lineup, ["DJ"]);
    assert.equal(slim[0]?.participants, undefined);
  });

  it("stacks events at the same pin", () => {
    const a = event({
      id: "a",
      title: "Night A",
      lat: 19.767,
      lng: -70.51,
      category: "music",
    });
    const b = event({
      id: "b",
      title: "Night B",
      lat: 19.767,
      lng: -70.51,
      category: "parties",
    });
    const pins = buildMapPins([a, b]);
    assert.equal(pins.length, 1);
    assert.equal(pins[0]?.events.length, 2);
  });

  it("keeps co-located venues on separate pins and fans them visually", () => {
    const cigar = event({
      id: "cigar",
      title: "Ron & Humos",
      venueSlug: "cigar-town-pop",
      venue: "Cigar Town Pop",
      lat: 19.7915,
      lng: -70.6805,
    });
    const hideout = event({
      id: "hideout",
      title: "Rock en Español",
      venueSlug: "the-hideout-puerto-plata",
      venue: "The Hideout",
      lat: 19.7915,
      lng: -70.6805,
    });
    const pins = buildMapPins([cigar, hideout]);
    assert.equal(pins.length, 2);
    assert.ok(pins.every((p) => p.stackOffset != null));
    const offsets = new Set(pins.map((p) => p.stackOffset!.join(",")));
    assert.equal(offsets.size, 2);
  });

  it("does not fan solitary pins", () => {
    const pins = buildMapPins([
      event({
        id: "solo",
        title: "Solo",
        venueSlug: "lax-cabarete",
        lat: 19.75,
        lng: -70.4,
      }),
    ]);
    assert.equal(pins.length, 1);
    assert.equal(pins[0]?.stackOffset, undefined);
  });

  it("picks the geographically nearest pin", () => {
    const pins = buildMapPins([
      event({
        id: "a",
        title: "A",
        lat: 19.76,
        lng: -70.51,
      }),
      event({
        id: "b",
        title: "B",
        lat: 19.761,
        lng: -70.511,
      }),
      event({
        id: "c",
        title: "C",
        lat: 19.8,
        lng: -70.7,
      }),
    ]);
    const from = pins.find((p) => p.events[0]?.id === "a")!;
    const nearest = nearestMapPin(pins, from.id);
    assert.equal(nearest?.events[0]?.id, "b");
  });

  it("skips excluded pins when picking nearest", () => {
    const pins = buildMapPins([
      event({
        id: "a",
        title: "A",
        lat: 19.76,
        lng: -70.51,
      }),
      event({
        id: "b",
        title: "B",
        lat: 19.761,
        lng: -70.511,
      }),
      event({
        id: "c",
        title: "C",
        // ~620 m — inside the 1 km swing cap (old 5 km coords were ~1.2 km)
        lat: 19.763,
        lng: -70.515,
      }),
    ]);
    const from = pins.find((p) => p.events[0]?.id === "a")!;
    const b = pins.find((p) => p.events[0]?.id === "b")!;
    const nearest = nearestMapPin(pins, from.id, [b.id]);
    assert.equal(nearest?.events[0]?.id, "c");
  });

  it("picks the closest pin west and east of the open card", () => {
    const pins = buildMapPins([
      event({
        id: "west",
        title: "West",
        lat: 19.8,
        lng: -70.69,
      }),
      event({
        id: "mid",
        title: "Mid",
        lat: 19.76,
        lng: -70.51,
      }),
      event({
        id: "east",
        title: "East",
        lat: 19.75,
        lng: -70.4,
      }),
    ]);
    const mid = pins.find((p) => p.events[0]?.id === "mid")!;
    assert.equal(adjacentMapPin(pins, mid.id, -1)?.events[0]?.id, "west");
    assert.equal(adjacentMapPin(pins, mid.id, 1)?.events[0]?.id, "east");
    const west = pins.find((p) => p.events[0]?.id === "west")!;
    assert.equal(adjacentMapPin(pins, west.id, -1)?.events[0]?.id, "east");
    const east = pins.find((p) => p.events[0]?.id === "east")!;
    assert.equal(adjacentMapPin(pins, east.id, 1)?.events[0]?.id, "west");
  });

  it("ignores pins beyond the swing max distance", () => {
    const pins = buildMapPins([
      event({
        id: "a",
        title: "A",
        lat: 19.76,
        lng: -70.51,
      }),
      event({
        id: "near",
        title: "Near",
        lat: 19.761,
        lng: -70.511,
      }),
      event({
        id: "far",
        title: "Far",
        // ~20 km west — Puerto Plata-ish from Sosúa
        lat: 19.8,
        lng: -70.7,
      }),
    ]);
    const from = pins.find((p) => p.events[0]?.id === "a")!;
    const near = pins.find((p) => p.events[0]?.id === "near")!;
    assert.equal(nearestMapPin(pins, from.id)?.events[0]?.id, "near");
    assert.equal(nearestMapPin(pins, from.id, [near.id]), null);
  });

  it("uses the first event image as the pin thumbnail", () => {
    const a = event({
      id: "a",
      title: "Night A",
      lat: 19.767,
      lng: -70.51,
      imageUrl: "/events/night-a.jpg",
    });
    const b = event({
      id: "b",
      title: "Night B",
      lat: 19.767,
      lng: -70.51,
      imageUrl: "/events/night-b.jpg",
    });
    const pins = buildMapPins([a, b]);
    assert.equal(pins[0]?.thumbUrl, "/events/night-a.jpg");
  });

  it("filters by category after time", () => {
    const music = event({
      id: "m",
      title: "Band",
      lat: 19.76,
      lng: -70.51,
      category: "music",
      date: "2026-10-07",
    });
    const food = event({
      id: "f",
      title: "Dinner",
      lat: 19.75,
      lng: -70.41,
      category: "food-drinks",
      date: "2026-10-07",
    });
    const filtered = filterMapEvents([music, food], "today", "music");
    // Date-dependent; at least category filter applies when dates match.
    assert.ok(filtered.every((e) => e.category === "music" || e.categories?.includes("music")));
  });

  it("Today pins only venues with a matching one-off or recurring listing", () => {
    /** Wed Oct 14, 2026 2:00 PM America/Santo_Domingo. */
    const afternoon = new Date("2026-10-14T18:00:00.000Z");
    const todayOneOff = event({
      id: "today-special",
      title: "Tonight special",
      lat: 19.76,
      lng: -70.51,
      venueSlug: "venue-today",
      date: "2026-10-14",
      time: "8:00 PM",
    });
    const otherDay = event({
      id: "friday-only",
      title: "Friday party",
      lat: 19.75,
      lng: -70.41,
      venueSlug: "venue-friday",
      date: "2026-10-16",
      time: "10:00 PM",
    });
    const weeklyMonday = event({
      id: "monday-recurring",
      title: "Monday karaoke",
      lat: 19.8,
      lng: -70.69,
      venueSlug: "venue-monday",
      date: "2026-01-01",
      recurrence: "weekly",
      recurrenceDay: 1,
      time: "8:00 PM",
    });
    const weeklyWednesday = event({
      id: "wednesday-recurring",
      title: "Wednesday live",
      lat: 19.77,
      lng: -70.66,
      venueSlug: "venue-wednesday",
      date: "2026-01-01",
      recurrence: "weekly",
      recurrenceDay: 3,
      time: "7:00 PM",
    });

    const todayEvents = filterMapEvents(
      [todayOneOff, otherDay, weeklyMonday, weeklyWednesday],
      "today",
      "all",
      afternoon,
    );
    assert.deepEqual(
      todayEvents.map((e) => e.id).sort(),
      ["today-special", "wednesday-recurring"],
    );

    const pins = buildMapPins(todayEvents);
    assert.equal(pins.length, 2);
    assert.ok(pins.every((pin) => pin.events.length > 0));
    assert.ok(pins.every((pin) => !pin.venueOnly));
    const slugs = new Set(
      pins.map((pin) => pin.events[0]?.venueSlug).filter(Boolean),
    );
    assert.deepEqual([...slugs].sort(), ["venue-today", "venue-wednesday"]);

    const allPins = buildMapPins(
      filterMapEvents(
        [todayOneOff, otherDay, weeklyMonday, weeklyWednesday],
        "all",
        "all",
        afternoon,
      ),
    );
    assert.equal(allPins.length, 4);
  });

  it("drops closed-for-the-day listings from the map Today filter", () => {
    /** Tue Oct 13, 2026 11:51 PM America/Santo_Domingo. */
    const lateNight = new Date("2026-10-14T03:51:00.000Z");
    const museum = event({
      id: "fortaleza",
      title: "Museum Hours",
      lat: 19.804,
      lng: -70.695,
      category: "culture",
      date: "2026-10-13",
      time: "10 AM–6 PM",
      recurrence: "daily",
    });
    const nightClub = event({
      id: "club",
      title: "Late set",
      lat: 19.76,
      lng: -70.51,
      category: "parties",
      date: "2026-10-13",
      time: "10 PM–2 AM",
    });
    const today = filterMapEvents([museum, nightClub], "today", "all", lateNight);
    assert.equal(
      today.some((e) => e.id === "fortaleza"),
      false,
      "closed museum should leave Today",
    );
    assert.ok(
      today.some((e) => e.id === "club"),
      "still-open or overnight night should stay",
    );
    const all = filterMapEvents([museum, nightClub], "all", "all", lateNight);
    assert.ok(all.some((e) => e.id === "fortaleza"));
  });

  it("widens venue deep-link when-filter when Today has no pin but Weekend does", () => {
    /** Fri Oct 30, 2026 noon AST — Wicked Night is tomorrow (Sat). */
    const friday = new Date("2026-10-30T16:00:00.000Z");
    const tomorrow = event({
      id: "la-lola-wicked",
      title: "Wicked Night",
      lat: 19.789103,
      lng: -70.669808,
      venueSlug: "la-lola-malecon",
      date: "2026-10-31",
      category: "halloween",
    });
    assert.equal(
      mapWhenForVenueDeepLink([tomorrow], "la-lola-malecon", friday),
      "weekend",
    );
    assert.equal(
      mapWhenForVenueDeepLink([tomorrow], "missing-venue", friday),
      "today",
    );
  });

  it("adds a venue-only pin when the deep-linked venue has no events", () => {
    const neighbor = event({
      id: "vino",
      title: "Band night",
      lat: 19.7768222,
      lng: -70.6597699,
      venueSlug: "vinoteca-wine-house",
    });
    const pins = buildMapPins([neighbor]);
    const withVenue = withVenueDeepLinkPin(pins, {
      slug: "kviar-costa-dorada",
      name: "Kviar Show Disco & Casino",
      city: "Puerto Plata",
      lat: 19.776438,
      lng: -70.659688,
    }, "/venues/kviar.jpg");
    assert.equal(withVenue.length, 2);
    const venuePin = withVenue.find((p) => p.venueOnly?.slug === "kviar-costa-dorada");
    assert.ok(venuePin);
    assert.equal(venuePin?.id, venueOnlyPinId("kviar-costa-dorada"));
    assert.equal(venuePin?.events.length, 0);
    assert.equal(venuePin?.thumbUrl, "/venues/kviar.jpg");
  });

  it("does not duplicate when the venue already has an event pin", () => {
    const listed = event({
      id: "k1",
      title: "Casino night",
      lat: 19.776438,
      lng: -70.659688,
      venueSlug: "kviar-costa-dorada",
    });
    const pins = buildMapPins([listed]);
    const withVenue = withVenueDeepLinkPin(pins, {
      slug: "kviar-costa-dorada",
      name: "Kviar Show Disco & Casino",
      city: "Puerto Plata",
      lat: 19.776438,
      lng: -70.659688,
    });
    assert.equal(withVenue.length, 1);
    assert.equal(withVenue[0]?.venueOnly, undefined);
  });

  it("builds cruise loop pins on a MITUR ship day and none on a gap day", () => {
    const copy = {
      "taino-walk": { title: "Centro walk", body: "Walk downtown." },
      "taino-culture": { title: "Culture loop", body: "Museums." },
      "amber-local": { title: "Cofresí loop", body: "Beach strip." },
      "amber-centro": { title: "Centro taxi", body: "Taxi into town." },
    };
    const oct1 = new Date("2026-10-01T16:00:00.000Z");
    const pins = buildCruiseLoopMapPins("en", copy, oct1);
    assert.equal(pins.length, 4);
    assert.ok(pins.every((pin) => pin.loop));
    assert.ok(pins.some((pin) => pin.id === loopPinId("taino-walk")));
    assert.ok(pins.some((pin) => pin.loop?.href.includes("/cruise/taino-bay/")));

    const nov7 = new Date("2026-11-07T16:00:00.000Z");
    assert.deepEqual(buildCruiseLoopMapPins("en", copy, nov7), []);
  });

  it("pins today's cruise calls on the terminal", () => {
    const dec23 = new Date("2026-12-23T16:00:00.000Z");
    const events = cruiseCallEventsForLocale("en", dec23).filter(
      (event) => event.date === "2026-12-23",
    );
    const pins = buildCruiseCallMapPins(events, dec23);
    assert.equal(pins.length, 3);
    assert.ok(pins.every((pin) => pin.id.startsWith("ship:")));
    assert.ok(
      pins.some(
        (pin) =>
          pin.events[0]?.lineup?.[0] === "MSC Grandiosa" &&
          pin.lat === CRUISE_PORTS["taino-bay"].lat,
      ),
    );
  });
});
