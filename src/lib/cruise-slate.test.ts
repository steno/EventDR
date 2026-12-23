import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import {
  applyCruiseSlate,
  bundledCruiseSlate,
  getDatedCruiseCalls,
  hasCruiseShipsToday,
  hasDatedCruiseSchedule,
  typicalCruiseCallsForPort,
} from "./cruise";
import { parseCruiseSlatePayload } from "./cruise-slate";
import { cruiseCallEventsForLocale } from "./cruise-call-events";

afterEach(() => {
  applyCruiseSlate(null);
});

describe("cruise slate payload", () => {
  it("accepts clock strings and defaults all-aboard to sail minus 30", () => {
    const parsed = parseCruiseSlatePayload({
      months: ["2027-01"],
      calls: [
        {
          date: "2027-01-04",
          port: "taino-bay",
          ship: "MSC World America",
          arrive: "09:00",
          sail: "17:00",
        },
      ],
    });
    assert.equal(parsed.ok, true);
    if (!parsed.ok) return;
    assert.deepEqual(parsed.slate.months, ["2027-01"]);
    assert.equal(parsed.slate.calls[0]?.allAboardMinutes, 16 * 60 + 30);
    assert.equal(
      parsed.slate.calls[0]?.id,
      "taino-bay-2027-01-04-msc-world-america",
    );
  });

  it("rejects a sail that is not after arrive", () => {
    const parsed = parseCruiseSlatePayload({
      calls: [
        {
          date: "2026-12-23",
          port: "amber-cove",
          ship: "Carnival Sunshine",
          arriveMinutes: 16 * 60,
          sailMinutes: 7 * 60,
        },
      ],
    });
    assert.equal(parsed.ok, false);
  });
});

describe("runtime cruise slate", () => {
  it("uses the applied slate for ship days and generated events", () => {
    applyCruiseSlate({
      months: ["2027-01"],
      calls: [
        {
          id: "taino-bay-2027-01-04-msc-world-america",
          date: "2027-01-04",
          port: "taino-bay",
          ship: "MSC World America",
          arriveMinutes: 9 * 60,
          sailMinutes: 17 * 60,
          allAboardMinutes: 16 * 60 + 30,
        },
      ],
    });

    const jan4 = new Date("2027-01-04T16:00:00.000Z");
    assert.equal(hasDatedCruiseSchedule("2027-01-04"), true);
    assert.equal(hasDatedCruiseSchedule("2026-12-23"), false);
    assert.equal(hasCruiseShipsToday(jan4), true);
    assert.deepEqual(
      typicalCruiseCallsForPort("taino-bay", jan4).map((call) => call.ship),
      ["MSC World America"],
    );
    assert.deepEqual(
      cruiseCallEventsForLocale("en", jan4).map((event) => event.lineup?.[0]),
      ["MSC World America"],
    );
  });

  it("falls back to the bundled December seed after the slate is cleared", () => {
    applyCruiseSlate({
      months: ["2027-01"],
      calls: [],
    });
    applyCruiseSlate(null);
    const bundled = bundledCruiseSlate();
    assert.equal(getDatedCruiseCalls(), bundled.calls);
    assert.equal(hasDatedCruiseSchedule("2026-12-23"), true);
    assert.equal(
      hasCruiseShipsToday(new Date("2026-12-23T16:00:00.000Z")),
      true,
    );
  });
});
