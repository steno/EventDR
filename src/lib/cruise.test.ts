import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  ALL_ABOARD_PRESETS,
  CRUISE_PORTS,
  CRUISE_PORT_SLUGS,
  DATED_CRUISE_CALLS,
  cruiseDayPhase,
  cruiseLoopPath,
  cruisePath,
  cruisePortsSelectableToday,
  cruisePortsWithShipsToday,
  cruiseTravelFromPort,
  cruiseVenueAllowlist,
  defaultAllAboardForPort,
  defaultCruisePortToday,
  formatAllAboardParam,
  formatClockMinutes,
  formatRemainingDuration,
  getCruiseVisitMinutes,
  hasCruiseShipsToday,
  isCruiseHomeShipPillHours,
  itinerariesForPort,
  itineraryById,
  itineraryTimeFit,
  leaveByMinutes,
  loopTravelProfile,
  loopWaypoints,
  parseAllAboardMinutes,
  portHasCruiseShipsToday,
  rankCruiseEvents,
  typicalCruiseCallsForWeekday,
  typicalCruiseCallsForPort,
  viableItinerariesForPort,
  visibleCruiseEvents,
} from "./cruise";
import { SEED_VENUES } from "./venues-seed";
import type { Event } from "./types";

/** Saturday 29 Aug 2026, 11:00 AST. */
const MORNING = new Date("2026-08-29T15:00:00.000Z");
/** Saturday 29 Aug 2026, 15:00 AST — late for a 16:30 all-aboard. */
const LATE = new Date("2026-08-29T19:00:00.000Z");

function event(
  partial: Partial<Event> & Pick<Event, "id" | "title" | "venueSlug">,
): Event {
  return {
    description: "",
    date: "2026-08-29",
    location: "Puerto Plata",
    category: "culture",
    format: "physical",
    time: "9:00 AM – 6:00 PM",
    ...partial,
  };
}

describe("parseAllAboardMinutes", () => {
  it("reads 24h, compact, and AM/PM clocks", () => {
    assert.equal(parseAllAboardMinutes("16:30"), 16 * 60 + 30);
    assert.equal(parseAllAboardMinutes("17.00"), 17 * 60);
    assert.equal(parseAllAboardMinutes("1630"), 16 * 60 + 30);
    assert.equal(parseAllAboardMinutes("4:30 PM"), 16 * 60 + 30);
    assert.equal(parseAllAboardMinutes(""), 16 * 60 + 30);
  });
});

describe("cruise port heroes", () => {
  it("uses the ship-at-port photo for each terminal", () => {
    for (const slug of CRUISE_PORT_SLUGS) {
      assert.equal(CRUISE_PORTS[slug].imageSrc, `/cruise/${slug}.jpg`);
    }
  });
});

describe("ALL_ABOARD_PRESETS", () => {
  it("covers Puerto Plata sail windows from early Celebrity to late Virgin", () => {
    assert.equal(ALL_ABOARD_PRESETS[0], 13 * 60);
    assert.equal(ALL_ABOARD_PRESETS.at(-1), 18 * 60 + 30);
    // Quarter-hour steps so Disney :15 sails and half-hour cards both match.
    for (let i = 1; i < ALL_ABOARD_PRESETS.length; i++) {
      assert.equal(ALL_ABOARD_PRESETS[i]! - ALL_ABOARD_PRESETS[i - 1]!, 15);
    }
    // Default (16:30) stays a selectable option for the common 17:00 sail.
    assert.ok(ALL_ABOARD_PRESETS.includes(CRUISE_PORTS["taino-bay"].defaultAllAboardMinutes));
    assert.ok(ALL_ABOARD_PRESETS.includes(CRUISE_PORTS["amber-cove"].defaultAllAboardMinutes));
  });
});

describe("typicalCruiseCallsForWeekday", () => {
  it("lists Monday Taino regulars and prefers MSC’s 16:30 default", () => {
    const monday = typicalCruiseCallsForWeekday("taino-bay", 1);
    assert.ok(monday.some((call) => call.ship === "Norwegian Luna"));
    assert.ok(monday.some((call) => call.ship === "MSC World America"));
    // Monday outside dated months (Sep) still uses weekday fallback
    const mon = new Date("2026-09-07T16:00:00.000Z");
    assert.equal(defaultAllAboardForPort("taino-bay", mon), 16 * 60 + 30);
  });

  it("lists Tuesday early Celebrity and NCL Prima at Taino Bay", () => {
    const tuesday = typicalCruiseCallsForWeekday("taino-bay", 2);
    assert.equal(
      tuesday.find((call) => call.ship === "Celebrity Beyond")?.allAboardMinutes,
      14 * 60,
    );
    assert.equal(
      tuesday.find((call) => call.ship === "Norwegian Prima")?.allAboardMinutes,
      15 * 60 + 30,
    );
    // Prefer Prima (16:00 sail) over Beyond (14:30) as closer to 17:00.
    const tue = new Date("2026-09-08T16:00:00.000Z");
    assert.equal(defaultAllAboardForPort("taino-bay", tue), 15 * 60 + 30);
  });

  it("offers Amber Cove Carnival afternoon window on weekdays", () => {
    const wednesday = typicalCruiseCallsForWeekday("amber-cove", 3);
    assert.ok(wednesday.some((call) => call.allAboardMinutes === 16 * 60 + 30));
    const wed = new Date("2026-09-09T16:00:00.000Z");
    assert.equal(defaultAllAboardForPort("amber-cove", wed), 16 * 60 + 30);
  });
});

describe("dated October 2026 MITUR schedule", () => {
  it("loads 38 official Oct calls (18 Amber / 20 Taino)", () => {
    const oct = DATED_CRUISE_CALLS.filter((c) => c.date.startsWith("2026-10"));
    assert.equal(oct.length, 38);
    assert.equal(oct.filter((c) => c.port === "amber-cove").length, 18);
    assert.equal(oct.filter((c) => c.port === "taino-bay").length, 20);
  });

  it("loads 60 official Nov calls (26 Amber / 34 Taino)", () => {
    const nov = DATED_CRUISE_CALLS.filter((c) => c.date.startsWith("2026-11"));
    assert.equal(nov.length, 60);
    assert.equal(nov.filter((c) => c.port === "amber-cove").length, 26);
    assert.equal(nov.filter((c) => c.port === "taino-bay").length, 34);
  });

  it("loads 76 official Dec calls (34 Amber / 42 Taino)", () => {
    const dec = DATED_CRUISE_CALLS.filter((c) => c.date.startsWith("2026-12"));
    assert.equal(dec.length, 76);
    assert.equal(dec.filter((c) => c.port === "amber-cove").length, 34);
    assert.equal(dec.filter((c) => c.port === "taino-bay").length, 42);
  });

  it("lists the Dec 23 ships instead of weekday guesses", () => {
    const dec23 = new Date("2026-12-23T16:00:00.000Z");
    assert.deepEqual(
      typicalCruiseCallsForPort("amber-cove", dec23).map((c) => c.ship),
      ["Carnival Sunshine", "Carnival Celebration"],
    );
    assert.deepEqual(
      typicalCruiseCallsForPort("taino-bay", dec23).map((c) => c.ship),
      ["MSC Grandiosa"],
    );
    assert.equal(hasCruiseShipsToday(dec23), true);
  });

  it("closes cruise mode on Dec 27 2026 (dated gap day)", () => {
    const dec27 = new Date("2026-12-27T16:00:00.000Z");
    assert.equal(hasCruiseShipsToday(dec27), false);
  });

  it("uses MITUR ships for today instead of weekday guesses", () => {
    // Thu 1 Oct 2026 noon AST
    const oct1 = new Date("2026-10-01T16:00:00.000Z");
    const amber = typicalCruiseCallsForPort("amber-cove", oct1);
    const taino = typicalCruiseCallsForPort("taino-bay", oct1);
    assert.deepEqual(
      amber.map((c) => c.ship),
      ["Caribbean Princess"],
    );
    assert.deepEqual(
      taino.map((c) => c.ship),
      ["Norwegian Luna"],
    );
    assert.equal(defaultAllAboardForPort("amber-cove", oct1), 16 * 60 + 30);
    assert.equal(defaultAllAboardForPort("taino-bay", oct1), 17 * 60 + 30);
  });

  it("returns no ships on a dated empty day (no weekday invent)", () => {
    // Fri 2 Oct 2026 — blank on the MITUR October calendar
    const oct2 = new Date("2026-10-02T16:00:00.000Z");
    assert.deepEqual(typicalCruiseCallsForPort("taino-bay", oct2), []);
    assert.deepEqual(typicalCruiseCallsForPort("amber-cove", oct2), []);
    assert.equal(
      defaultAllAboardForPort("taino-bay", oct2),
      CRUISE_PORTS["taino-bay"].defaultAllAboardMinutes,
    );
    assert.equal(hasCruiseShipsToday(oct2), false);
    assert.deepEqual(cruisePortsWithShipsToday(oct2), []);
    assert.equal(isCruiseHomeShipPillHours(oct2), false);
  });

  it("blocks cruise mode on Nov 7 2026 (MITUR gap day)", () => {
    // Sat 7 Nov — between Independence (6th) and Getaway (8th)
    const nov7 = new Date("2026-11-07T16:00:00.000Z");
    assert.equal(hasCruiseShipsToday(nov7), false);
    assert.equal(portHasCruiseShipsToday("amber-cove", nov7), false);
    assert.equal(portHasCruiseShipsToday("taino-bay", nov7), false);
    assert.deepEqual(cruisePortsSelectableToday(nov7), []);
    assert.equal(isCruiseHomeShipPillHours(nov7), false);
  });

  it("keeps both ports selectable when only one pier has ships", () => {
    // Mon 9 Nov 2026 — Celebrity Apex at Taino Bay only
    const nov9 = new Date("2026-11-09T16:00:00.000Z");
    assert.equal(portHasCruiseShipsToday("taino-bay", nov9), true);
    assert.equal(portHasCruiseShipsToday("amber-cove", nov9), false);
    assert.deepEqual(cruisePortsWithShipsToday(nov9), ["taino-bay"]);
    assert.equal(defaultCruisePortToday(nov9), "taino-bay");
    assert.deepEqual(cruisePortsSelectableToday(nov9), [
      "taino-bay",
      "amber-cove",
    ]);

    // Wed 8 Oct 2026 — Caribbean Princess at Amber Cove only
    const oct8 = new Date("2026-10-08T16:00:00.000Z");
    assert.equal(portHasCruiseShipsToday("amber-cove", oct8), true);
    assert.equal(portHasCruiseShipsToday("taino-bay", oct8), false);
    assert.equal(defaultCruisePortToday(oct8), "amber-cove");
    assert.deepEqual(cruisePortsSelectableToday(oct8), [
      "taino-bay",
      "amber-cove",
    ]);
  });

  it("matches Disney Dream’s :15 sail all-aboard on Oct 6", () => {
    const oct6 = new Date("2026-10-06T16:00:00.000Z");
    const taino = typicalCruiseCallsForPort("taino-bay", oct6);
    assert.ok(taino.some((c) => c.ship === "Disney Dream"));
    assert.equal(
      taino.find((c) => c.ship === "Disney Dream")?.allAboardMinutes,
      16 * 60 + 45,
    );
  });

  it("lists Caribbean Princess at Amber Cove on Oct 8, not Disney Dream", () => {
    const oct8 = new Date("2026-10-08T16:00:00.000Z");
    const amber = typicalCruiseCallsForPort("amber-cove", oct8);
    const taino = typicalCruiseCallsForPort("taino-bay", oct8);
    assert.deepEqual(
      amber.map((c) => c.ship),
      ["Caribbean Princess"],
    );
    assert.equal(amber[0]?.allAboardMinutes, 17 * 60 + 30);
    assert.deepEqual(taino, []);
  });

  it("lists Disney Destiny at Taino Bay on Oct 22", () => {
    const oct22 = new Date("2026-10-22T16:00:00.000Z");
    const taino = typicalCruiseCallsForPort("taino-bay", oct22);
    assert.ok(taino.some((c) => c.ship === "Disney Destiny"));
    assert.equal(
      taino.find((c) => c.ship === "Disney Destiny")?.allAboardMinutes,
      15 * 60 + 45,
    );
  });
});

describe("leaveByMinutes", () => {
  it("pads Taino Bay 75 min and Amber Cove 90 min", () => {
    assert.equal(
      leaveByMinutes(CRUISE_PORTS["taino-bay"], 16 * 60 + 30),
      15 * 60 + 15,
    );
    assert.equal(
      leaveByMinutes(CRUISE_PORTS["amber-cove"], 16 * 60 + 30),
      15 * 60,
    );
  });
});

describe("cruiseDayPhase", () => {
  it("is open in the morning, leave-now after leave-by, sailed after all-aboard", () => {
    const port = CRUISE_PORTS["taino-bay"];
    const aboard = 16 * 60 + 30;
    assert.equal(cruiseDayPhase(port, aboard, MORNING), "open");
    const rushing = new Date("2026-08-29T19:40:00.000Z"); // 15:40 AST
    assert.equal(cruiseDayPhase(port, aboard, rushing), "leave-now");
    const evening = new Date("2026-08-29T21:45:00.000Z"); // 17:45 AST
    assert.equal(cruiseDayPhase(port, aboard, evening), "sailed");
  });
});

describe("formatClockMinutes", () => {
  it("uses 12h for English and 24h for Spanish", () => {
    assert.equal(formatClockMinutes(16 * 60 + 30, "en"), "4:30 PM");
    assert.equal(formatClockMinutes(16 * 60 + 30, "es"), "16:30");
    assert.equal(formatAllAboardParam(16 * 60 + 30), "16:30");
  });
});

describe("formatRemainingDuration", () => {
  it("uses CLDR short hours and minutes instead of a raw minute count", () => {
    const mixed = formatRemainingDuration(86, "en");
    assert.match(mixed, /1/);
    assert.match(mixed, /26/);
    assert.match(mixed, /hr/i);
    assert.match(mixed, /min/i);
    assert.doesNotMatch(mixed, /86/);

    const spanish = formatRemainingDuration(86, "es");
    assert.match(spanish, /1/);
    assert.match(spanish, /26/);
    assert.match(spanish, /min/i);
    assert.doesNotMatch(spanish, /86/);

    const onlyMinutes = formatRemainingDuration(26, "en");
    assert.match(onlyMinutes, /26/);
    assert.match(onlyMinutes, /min/i);
    assert.doesNotMatch(onlyMinutes, /hr/i);

    const exactHour = formatRemainingDuration(60, "en");
    assert.match(exactHour, /1/);
    assert.match(exactHour, /hr/i);
    assert.doesNotMatch(exactHour, /\b0\b/);
  });
});

describe("cruisePath", () => {
  it("omits the default all-aboard query", () => {
    assert.equal(cruisePath("en", "taino-bay"), "/en/cruise/taino-bay");
    assert.equal(
      cruisePath("es", "amber-cove", 17 * 60),
      "/es/cruise/amber-cove?allAboard=17:00",
    );
  });
});

describe("cruiseLoopPath", () => {
  it("nests the loop under its port and keeps all-aboard", () => {
    assert.equal(
      cruiseLoopPath("en", "taino-bay", "taino-walk"),
      "/en/cruise/taino-bay/taino-walk",
    );
    assert.equal(
      cruiseLoopPath("fr", "amber-cove", "amber-local", 17 * 60),
      "/fr/cruise/amber-cove/amber-local?allAboard=17:00",
    );
  });
});

describe("itineraryById", () => {
  it("returns the editorial loop or null", () => {
    assert.equal(itineraryById("taino-walk")?.port, "taino-bay");
    assert.equal(itineraryById("amber-centro")?.port, "amber-cove");
    assert.equal(itineraryById("not-a-loop"), null);
  });
});

describe("loopTravelProfile", () => {
  it("walks Centro loops and drives Amber taxi loops", () => {
    assert.equal(loopTravelProfile(itineraryById("taino-walk")!), "walking");
    assert.equal(loopTravelProfile(itineraryById("taino-culture")!), "walking");
    assert.equal(loopTravelProfile(itineraryById("amber-local")!), "driving");
    assert.equal(loopTravelProfile(itineraryById("amber-centro")!), "driving");
  });
});

describe("loopWaypoints", () => {
  it("closes the circuit at the ship with every stop in order", () => {
    const loop = itineraryById("taino-walk");
    assert.ok(loop);
    const points = loopWaypoints(
      CRUISE_PORTS["taino-bay"],
      loop,
      SEED_VENUES,
      "Taino Bay",
    );
    assert.ok(points);
    assert.equal(points[0]?.kind, "port");
    assert.equal(points[0]?.lat, CRUISE_PORTS["taino-bay"].lat);
    assert.deepEqual(
      points.slice(1, -1).map((stop) => stop.slug),
      [...loop.stopSlugs],
    );
    const last = points[points.length - 1];
    assert.equal(last?.kind, "port");
    assert.equal(last?.lat, points[0]?.lat);
    assert.equal(last?.lng, points[0]?.lng);
    assert.ok(points.length === loop.stopSlugs.length + 2);
  });

  it("returns null when no stop can be placed", () => {
    const loop = itineraryById("taino-walk");
    assert.ok(loop);
    assert.equal(
      loopWaypoints(CRUISE_PORTS["taino-bay"], loop, [], "Taino Bay"),
      null,
    );
  });
});

describe("cruiseTravelFromPort", () => {
  it("treats Fortaleza as a walk from Taino Bay", () => {
    const travel = cruiseTravelFromPort(CRUISE_PORTS["taino-bay"], {
      lat: 19.8041466,
      lng: -70.6958831,
    });
    assert.equal(travel.kind, "walk");
    assert.ok(travel.walkMinutes <= 8);
  });

  it("treats Centro as a taxi from Amber Cove, not a walk", () => {
    const travel = cruiseTravelFromPort(CRUISE_PORTS["amber-cove"], {
      lat: 19.8041466,
      lng: -70.6958831,
    });
    assert.equal(travel.kind, "taxi");
    assert.ok(travel.driveMinutes >= 18);
    assert.ok(travel.driveMinutes <= 32);
  });
});

describe("rankCruiseEvents", () => {
  const fortaleza = event({
    id: "fortaleza",
    title: "Fortaleza San Felipe",
    venueSlug: "fortaleza-san-felipe",
    lat: 19.8041466,
    lng: -70.6958831,
  });
  const museum = event({
    id: "ambar",
    title: "Amber Museum",
    venueSlug: "museo-ambar",
    lat: 19.7963741,
    lng: -70.6921771,
  });
  const lobster = event({
    id: "lobster",
    title: "Crazy Lobster",
    venueSlug: "crazy-lobster-maimon",
    category: "food-drinks",
    lat: 19.8341,
    lng: -70.7707,
  });
  const damajagua = event({
    id: "dama",
    title: "27 Charcos",
    venueSlug: "charcos-damajagua",
    category: "adventure",
    location: "Imbert, Puerto Plata",
    lat: 19.72,
    lng: -70.84,
  });
  const salsa = event({
    id: "salsa",
    title: "Salsa night",
    venueSlug: "zona-acapella-club",
    category: "dance",
    time: "9:00 PM – 2:00 AM",
    lat: 19.791341,
    lng: -70.682,
  });
  const cabarete = event({
    id: "lax",
    title: "Reggae at LAX",
    venueSlug: "lax-cabarete",
    location: "Cabarete",
    category: "music",
    lat: 19.7503643,
    lng: -70.406125,
  });

  it("keeps walkable Centro stops from Taino Bay and hides ship excursions", () => {
    const ranked = rankCruiseEvents(
      [fortaleza, museum, damajagua, salsa, cabarete],
      "taino-bay",
      16 * 60 + 30,
      MORNING,
    );
    const visible = visibleCruiseEvents(ranked);
    const ids = visible.map((item) => item.event.id);
    assert.ok(ids.includes("fortaleza"));
    assert.ok(ids.includes("ambar"));
    assert.equal(visible.find((item) => item.event.id === "fortaleza")?.fit, "walk");
    assert.equal(
      ranked.find((item) => item.event.id === "dama")?.fit,
      "ship-excursion",
    );
    assert.ok(!ids.includes("salsa"));
    assert.ok(!ids.includes("lax"));
  });

  it("ranks the Taino Bay village first from that port and hides it from Amber Cove", () => {
    const village = event({
      id: "taino-bay-village-daily",
      title: "Taino Bay Village Day",
      venueSlug: "taino-bay",
      category: "adventure",
      time: "8:00 AM – 6:00 PM",
      lat: 19.8054,
      lng: -70.6965,
    });
    const fromTaino = rankCruiseEvents(
      [fortaleza, museum, village],
      "taino-bay",
      16 * 60 + 30,
      MORNING,
    );
    const visible = visibleCruiseEvents(fromTaino);
    assert.equal(visible[0]?.event.id, "taino-bay-village-daily");
    assert.equal(visible[0]?.fit, "walk");
    assert.equal(
      getCruiseVisitMinutes({
        venueSlug: "taino-bay",
        category: "adventure",
        time: "8:00 AM – 6:00 PM",
      }),
      90,
    );

    const fromAmber = rankCruiseEvents(
      [village],
      "amber-cove",
      16 * 60 + 30,
      MORNING,
    );
    assert.equal(
      fromAmber.find((item) => item.event.id === "taino-bay-village-daily")?.fit,
      "too-far",
    );
    assert.ok(
      !visibleCruiseEvents(fromAmber).some(
        (item) => item.event.id === "taino-bay-village-daily",
      ),
    );
  });

  it("ranks the Amber Cove village first from that port and hides it from Taino Bay", () => {
    const village = event({
      id: "amber-cove-village-daily",
      title: "Amber Cove Village Day",
      venueSlug: "amber-cove",
      category: "adventure",
      time: "8:00 AM – 6:00 PM",
      lat: 19.8278,
      lng: -70.7417,
    });
    const fromAmber = rankCruiseEvents(
      [lobster, fortaleza, village],
      "amber-cove",
      16 * 60 + 30,
      MORNING,
    );
    const visible = visibleCruiseEvents(fromAmber);
    assert.equal(visible[0]?.event.id, "amber-cove-village-daily");
    assert.equal(visible[0]?.fit, "walk");
    assert.equal(
      getCruiseVisitMinutes({
        venueSlug: "amber-cove",
        category: "adventure",
        time: "8:00 AM – 6:00 PM",
      }),
      90,
    );

    const fromTaino = rankCruiseEvents(
      [village],
      "taino-bay",
      16 * 60 + 30,
      MORNING,
    );
    assert.equal(
      fromTaino.find((item) => item.event.id === "amber-cove-village-daily")?.fit,
      "too-far",
    );
    assert.ok(
      !visibleCruiseEvents(fromTaino).some(
        (item) => item.event.id === "amber-cove-village-daily",
      ),
    );
  });

  it("keeps Maimón lunch from Amber Cove and hides downtown Fortaleza", () => {
    const ranked = rankCruiseEvents(
      [fortaleza, lobster],
      "amber-cove",
      16 * 60 + 30,
      MORNING,
    );
    const visible = visibleCruiseEvents(ranked);
    assert.equal(visible.find((item) => item.event.id === "lobster")?.fit, "short-taxi");
    assert.ok(!visible.some((item) => item.event.id === "fortaleza"));
    assert.equal(
      ranked.find((item) => item.event.id === "fortaleza")?.fit,
      "too-far",
    );
  });

  it("hides Fortaleza from Amber Cove even when the pocket slug is missing", () => {
    const unlabeled = event({
      id: "fortaleza-coords",
      title: "Fortaleza San Felipe",
      venueSlug: "unlabeled-fortaleza",
      lat: 19.8041466,
      lng: -70.6958831,
    });
    const ranked = rankCruiseEvents(
      [unlabeled],
      "amber-cove",
      16 * 60 + 30,
      MORNING,
    );
    assert.equal(
      ranked.find((item) => item.event.id === "fortaleza-coords")?.fit,
      "too-far",
    );
    assert.ok(!visibleCruiseEvents(ranked).some((item) => item.event.id === "fortaleza-coords"));
  });

  it("hides a 45-minute museum when leave-by is minutes away", () => {
    const ranked = rankCruiseEvents(
      [fortaleza, museum],
      "taino-bay",
      16 * 60 + 30,
      LATE,
    );
    const visible = visibleCruiseEvents(ranked);
    assert.ok(!visible.some((item) => item.event.id === "ambar"));
    const fortalezaRank = ranked.find((item) => item.event.id === "fortaleza");
    assert.ok(fortalezaRank?.fit === "too-long" || fortalezaRank?.fit === "tight");
  });
});

describe("getCruiseVisitMinutes", () => {
  it("uses editorial stays for all-day attractions", () => {
    assert.equal(
      getCruiseVisitMinutes({
        venueSlug: "museo-ambar",
        category: "culture",
        time: "9:00 AM – 6:00 PM",
      }),
      45,
    );
    assert.equal(
      getCruiseVisitMinutes({
        venueSlug: "ocean-world",
        category: "adventure",
        time: "9:00 AM – 5:00 PM",
      }),
      150,
    );
  });
});

describe("itinerariesForPort", () => {
  it("lists both Taino Bay loops regardless of remaining time", () => {
    assert.deepEqual(
      itinerariesForPort("taino-bay").map((loop) => loop.id),
      ["taino-walk", "taino-culture"],
    );
  });

  it("lists both Amber Cove loops, including Centro", () => {
    assert.deepEqual(
      itinerariesForPort("amber-cove").map((loop) => loop.id),
      ["amber-local", "amber-centro"],
    );
  });
});

describe("itineraryTimeFit", () => {
  const walk = itineraryById("taino-walk")!;
  const centro = itineraryById("amber-centro")!;

  it("fits a downtown walk in the morning window", () => {
    assert.equal(itineraryTimeFit(walk, 4 * 60), "fits");
  });

  it("marks a long loop tight, then too late, as the window shrinks", () => {
    assert.equal(itineraryTimeFit(walk, 200), "tight");
    assert.equal(itineraryTimeFit(walk, 100), "too-late");
    assert.equal(itineraryTimeFit(walk, 0), "too-late");
  });

  it("treats Amber Centro as a long-window taxi", () => {
    assert.equal(itineraryTimeFit(centro, 210), "fits");
    assert.equal(itineraryTimeFit(centro, 190), "tight");
    assert.equal(itineraryTimeFit(centro, 120), "too-late");
  });
});

describe("viableItinerariesForPort", () => {
  it("drops Amber loops that need more time than remains before leave-by", () => {
    const open = viableItinerariesForPort("amber-cove", 4 * 60);
    assert.equal(open.length, 2);
    assert.ok(open.some((loop) => loop.id === "amber-local"));

    const late = viableItinerariesForPort("amber-cove", 33);
    assert.equal(late.length, 0);
  });

  it("keeps a tight Taino culture loop when the window is short but workable", () => {
    const ids = viableItinerariesForPort("taino-bay", 110).map((loop) => loop.id);
    assert.deepEqual(ids, ["taino-culture"]);
  });
});

function travelMinutes(
  port: (typeof CRUISE_PORTS)[keyof typeof CRUISE_PORTS],
  coords: { lat: number; lng: number },
): number {
  const travel = cruiseTravelFromPort(port, coords);
  return travel.kind === "walk" ? travel.walkMinutes : travel.driveMinutes;
}

describe("cruiseVenueAllowlist", () => {
  const bySlug = new Map(SEED_VENUES.map((venue) => [venue.slug, venue]));

  it("keeps Centro stops on Taino Bay and Maimón/Cofresí on Amber Cove", () => {
    const taino = cruiseVenueAllowlist("taino-bay");
    const amber = cruiseVenueAllowlist("amber-cove");
    assert.ok(taino.includes("taino-bay"));
    assert.ok(taino.includes("fortaleza-san-felipe"));
    assert.ok(!amber.includes("taino-bay"));
    assert.ok(!amber.includes("fortaleza-san-felipe"));
    assert.ok(amber.includes("amber-cove"));
    assert.ok(amber.includes("playa-cofresi"));
    assert.ok(amber.includes("crazy-lobster-maimon"));
    assert.ok(!amber.includes("taino-bay"));
    assert.ok(!amber.includes("fortaleza-san-felipe"));
    assert.ok(!amber.includes("museo-ambar"));
    assert.ok(!amber.includes("calle-sombrillas"));
    assert.ok(!amber.includes("fun-city"));
    assert.ok(!amber.includes("paella-pop-el-pueblito"));
  });

  it("only lists venues closer to that port than the other", () => {
    for (const portSlug of CRUISE_PORT_SLUGS) {
      const other = portSlug === "taino-bay" ? "amber-cove" : "taino-bay";
      for (const slug of cruiseVenueAllowlist(portSlug)) {
        const venue = bySlug.get(slug);
        assert.ok(venue?.lat != null && venue.lng != null, slug);
        const here = travelMinutes(CRUISE_PORTS[portSlug], venue);
        const there = travelMinutes(CRUISE_PORTS[other], venue);
        assert.ok(
          here < there,
          `${slug} is ${here} min from ${portSlug} vs ${there} from ${other}`,
        );
      }
    }
  });
});
