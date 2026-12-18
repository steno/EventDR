import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getDictionary } from "@/i18n/dictionaries";
import {
  applyActiveEditorialClosure,
  applyActiveEditorialClosureToVenue,
  EDITORIAL_ALERTS,
  formatAlertReopensOn,
  getHomeAlerts,
  isAlertActive,
  resolveAlertHref,
} from "./alerts";
import type { Venue } from "./types";

const dict = getDictionary("en");

const TODAY = new Date("2026-08-29T16:00:00.000Z"); // Sat 29 Aug 2026, AST afternoon

describe("isAlertActive", () => {
  it("includes the from and until days", () => {
    assert.equal(isAlertActive({ from: "2026-08-29", until: "2026-10-26" }, "2026-08-29"), true);
    assert.equal(isAlertActive({ from: "2026-08-29", until: "2026-10-26" }, "2026-10-26"), true);
    assert.equal(isAlertActive({ from: "2026-08-29", until: "2026-10-26" }, "2026-08-28"), false);
    assert.equal(isAlertActive({ from: "2026-08-29", until: "2026-10-26" }, "2026-10-27"), false);
  });
});

describe("formatAlertReopensOn", () => {
  it("formats a calendar day and a year-only estimate", () => {
    assert.equal(
      formatAlertReopensOn("2026-10-27", "en", dict),
      "Reopens Oct 27, 2026",
    );
    assert.equal(
      formatAlertReopensOn("2028", "en", dict),
      "Expected reopen around 2028",
    );
  });
});

describe("getHomeAlerts", () => {
  it("surfaces Teleférico, Iberostar, and Jazz on 29 Aug 2026", () => {
    const alerts = getHomeAlerts({
      locale: "en",
      dict: dict,
      now: TODAY,
    });
    const ids = alerts.map((a) => a.id);
    assert.equal(alerts[0]?.id, "teleferico-rebuild-2026");
    assert.equal(alerts[0]?.kind, "closure");
    assert.equal(alerts[0]?.closureStatus, "repair");
    assert.equal(alerts[0]?.reopensLabel, "Expected reopen around 2028");
    assert.equal(alerts[1]?.id, "iberostar-costa-dorada-refurb-2026");
    assert.equal(alerts[1]?.closureStatus, "temporary");
    assert.equal(alerts[1]?.reopensLabel, "Reopens Oct 27, 2026");
    assert.ok(ids.includes("dr-jazz-festival-2026"));
    assert.equal(alerts.find((a) => a.id === "dr-jazz-festival-2026")?.external, true);
  });

  it("drops Iberostar, VOYVOY, and Iván García after their windows", () => {
    const alerts = getHomeAlerts({
      locale: "en",
      dict: dict,
      now: new Date("2026-10-27T16:00:00.000Z"),
    });
    const ids = alerts.map((a) => a.id);
    assert.ok(ids.includes("teleferico-rebuild-2026"));
    assert.ok(ids.includes("dr-jazz-festival-2026"));
    assert.ok(!ids.includes("ivan-garcia-teatro-mantenimiento-2026"));
    assert.ok(!ids.includes("iberostar-costa-dorada-refurb-2026"));
    assert.ok(!ids.includes("voyvoy-cabarete-closed-2026-10"));
  });

  it("resolves internal vs official-site hrefs", () => {
    const tele = EDITORIAL_ALERTS[0]!;
    assert.equal(resolveAlertHref(tele.href, "en"), "/en/event/teleferico-puerto-plata-daily");
    const jazz = EDITORIAL_ALERTS.find((a) => a.id === "dr-jazz-festival-2026")!;
    assert.equal(resolveAlertHref(jazz.href, "es"), "https://www.drjazzfestival.com/");
  });

  it("does not duplicate an editorial closure as an auto venue card", () => {
    const venues: Venue[] = [
      {
        slug: "teleferico-puerto-plata",
        name: "Teleférico Puerto Plata",
        city: "Puerto Plata",
        description: "",
        lat: 0,
        lng: 0,
        temporarilyClosed: true,
      },
    ];
    const alerts = getHomeAlerts({
      locale: "en",
      dict: dict,
      venues,
      now: TODAY,
    });
    assert.equal(alerts.filter((a) => a.id.includes("teleferico")).length, 1);
  });
});

describe("applyActiveEditorialClosure", () => {
  const iberostar: {
    id: string;
    venueSlug: string;
    temporarilyClosed?: boolean;
  } = {
    id: "iberostar-costa-dorada-day-pass",
    venueSlug: "iberostar-waves-costa-dorada",
  };

  it("marks the Iberostar day pass closed during the refurb window", () => {
    const closed = applyActiveEditorialClosure(iberostar, "2026-09-01");
    assert.equal(closed.temporarilyClosed, true);
  });

  it("clears the day pass after the hotel reopens", () => {
    const open = applyActiveEditorialClosure(iberostar, "2026-10-27");
    assert.equal(open.temporarilyClosed, undefined);
  });

  it("marks the Iberostar venue closed during the same window", () => {
    const venueInput: { slug: string; temporarilyClosed?: boolean } = {
      slug: "iberostar-waves-costa-dorada",
    };
    const venue = applyActiveEditorialClosureToVenue(venueInput, "2026-09-01");
    assert.equal(venue.temporarilyClosed, true);
    const reopen = applyActiveEditorialClosureToVenue(venueInput, "2026-10-27");
    assert.equal(reopen.temporarilyClosed, undefined);
  });

  it("marks VOYVOY closed through 8 Oct and clears on reopen day 9 Oct", () => {
    const venueInput: { slug: string; temporarilyClosed?: boolean } = {
      slug: "voyvoy-cabarete",
    };
    const closed = applyActiveEditorialClosureToVenue(venueInput, "2026-09-16");
    assert.equal(closed.temporarilyClosed, true);
    const lastClosed = applyActiveEditorialClosureToVenue(venueInput, "2026-10-08");
    assert.equal(lastClosed.temporarilyClosed, true);
    const reopen = applyActiveEditorialClosureToVenue(venueInput, "2026-10-09");
    assert.equal(reopen.temporarilyClosed, undefined);
  });

  it("marks Mecla'o closed for renovations 20–28 Oct, open from 29 Oct with reopen watch through Halloween", () => {
    const venueInput: { slug: string; temporarilyClosed?: boolean } = {
      slug: "meclao-rooftop",
    };
    assert.equal(
      applyActiveEditorialClosureToVenue(venueInput, "2026-10-19").temporarilyClosed,
      undefined,
    );
    assert.equal(
      applyActiveEditorialClosureToVenue(venueInput, "2026-10-20").temporarilyClosed,
      true,
    );
    assert.equal(
      applyActiveEditorialClosureToVenue(venueInput, "2026-10-28").temporarilyClosed,
      true,
    );
    assert.equal(
      applyActiveEditorialClosureToVenue(venueInput, "2026-10-29").temporarilyClosed,
      undefined,
    );
    assert.equal(
      applyActiveEditorialClosureToVenue(venueInput, "2026-10-30").temporarilyClosed,
      undefined,
    );
    assert.equal(
      applyActiveEditorialClosureToVenue(venueInput, "2026-11-01").temporarilyClosed,
      undefined,
    );

    const preReopen = applyActiveEditorialClosure(
      {
        id: "meclao-pre-reapertura-2026-10-29",
        venueSlug: "meclao-rooftop",
        temporarilyClosed: undefined as boolean | undefined,
      },
      "2026-10-28",
    );
    assert.equal(preReopen.temporarilyClosed, undefined);
    const whiteParty = applyActiveEditorialClosure(
      {
        id: "meclao-white-party-yona-ramz-2026-10-30",
        venueSlug: "meclao-rooftop",
        temporarilyClosed: undefined as boolean | undefined,
      },
      "2026-10-28",
    );
    assert.equal(whiteParty.temporarilyClosed, undefined);
    const liveNights = applyActiveEditorialClosure(
      {
        id: "meclao-rooftop-live-nights",
        venueSlug: "meclao-rooftop",
        temporarilyClosed: undefined as boolean | undefined,
      },
      "2026-10-28",
    );
    assert.equal(liveNights.temporarilyClosed, true);

    const editorial = EDITORIAL_ALERTS.find(
      (a) => a.id === "meclao-rooftop-renovation-2026-10",
    );
    assert.ok(editorial);
    assert.equal(editorial.closureStatus, "repair");
    assert.equal(editorial.until, "2026-10-28");
    assert.equal(editorial.reopensOn, "2026-10-29");
    assert.deepEqual(editorial.exceptEventIds, [
      "meclao-pre-reapertura-2026-10-29",
      "meclao-white-party-yona-ramz-2026-10-30",
      "meclao-blood-night-gaby-luna-2026-10-31",
    ]);
    assert.match(editorial.summary.en, /pre-reopening/);

    // Closure still active mid-window; Puerto Plata + North Coast home; not Cabarete.
    const mid = new Date("2026-10-24T16:00:00.000Z");
    const ppClosed = getHomeAlerts({
      locale: "en",
      dict,
      citySlug: "puerto-plata",
      now: mid,
      limit: 20,
    });
    const ppAlert = ppClosed.find(
      (a) => a.id === "meclao-rooftop-renovation-2026-10",
    );
    assert.ok(ppAlert);
    assert.equal(ppAlert.title, "Mecla'o Rooftop closed for renovations");
    assert.equal(ppAlert.closureStatus, "repair");
    assert.ok(ppAlert.reopensLabel);

    const homeMid = getHomeAlerts({
      locale: "en",
      dict,
      citySlug: null,
      now: mid,
      limit: 20,
    });
    assert.ok(homeMid.some((a) => a.id === "meclao-rooftop-renovation-2026-10"));

    const cab = getHomeAlerts({
      locale: "en",
      dict,
      citySlug: "cabarete",
      now: mid,
      limit: 20,
    });
    assert.ok(!cab.some((a) => a.id === "meclao-rooftop-renovation-2026-10"));

    // Through 28 Oct: closure + reopen watch. From 29 Oct: open; watch through Halloween.
    const stillClosed = new Date("2026-10-28T16:00:00.000Z");
    const ppStill = getHomeAlerts({
      locale: "en",
      dict,
      citySlug: "puerto-plata",
      now: stillClosed,
      limit: 20,
    });
    assert.ok(ppStill.some((a) => a.id === "meclao-rooftop-renovation-2026-10"));
    assert.ok(ppStill.some((a) => a.id === "meclao-rooftop-reopen-2026-10-29"));

    const reopenNow = new Date("2026-10-29T16:00:00.000Z");
    const ppOpen = getHomeAlerts({
      locale: "en",
      dict,
      citySlug: "puerto-plata",
      now: reopenNow,
      limit: 20,
    });
    assert.ok(!ppOpen.some((a) => a.id === "meclao-rooftop-renovation-2026-10"));
    const watch = ppOpen.find((a) => a.id === "meclao-rooftop-reopen-2026-10-29");
    assert.ok(watch);
    assert.equal(watch.title, "Mecla'o Rooftop reopens Thu 29 Oct");
    assert.match(watch.summary, /Pre-reopening/);

    const afterHalloween = new Date("2026-11-01T16:00:00.000Z");
    const ppAfter = getHomeAlerts({
      locale: "en",
      dict,
      citySlug: "puerto-plata",
      now: afterHalloween,
      limit: 20,
    });
    assert.ok(!ppAfter.some((a) => a.id === "meclao-rooftop-renovation-2026-10"));
    assert.ok(!ppAfter.some((a) => a.id === "meclao-rooftop-reopen-2026-10-29"));
  });

  it("marks Gypsy Bowls closed after Last Bowl Call through 14 Oct, open 15 Oct", () => {
    const venueInput: { slug: string; temporarilyClosed?: boolean } = {
      slug: "gypsy-bowls-cabarete",
    };
    assert.equal(
      applyActiveEditorialClosureToVenue(venueInput, "2026-10-03").temporarilyClosed,
      undefined,
    );
    assert.equal(
      applyActiveEditorialClosureToVenue(venueInput, "2026-10-04").temporarilyClosed,
      true,
    );
    assert.equal(
      applyActiveEditorialClosureToVenue(venueInput, "2026-10-14").temporarilyClosed,
      true,
    );
    assert.equal(
      applyActiveEditorialClosureToVenue(venueInput, "2026-10-15").temporarilyClosed,
      undefined,
    );
  });

  it("marks Iván García closed through 12 Oct and open from 13 Oct", () => {
    const venueInput: { slug: string; temporarilyClosed?: boolean } = {
      slug: "ivan-garcia-teatro-escuela",
    };
    assert.equal(
      applyActiveEditorialClosureToVenue(venueInput, "2026-10-12").temporarilyClosed,
      true,
    );
    assert.equal(
      applyActiveEditorialClosureToVenue(venueInput, "2026-10-13").temporarilyClosed,
      undefined,
    );
  });

  it("keeps Last Bowl Call listable on event day while remodel closure is armed", () => {
    const event: { id: string; venueSlug: string; temporarilyClosed?: boolean } =
      {
        id: "gypsy-bowls-last-bowl-call-2026-10-03",
        venueSlug: "gypsy-bowls-cabarete",
      };
    assert.equal(
      applyActiveEditorialClosure(event, "2026-10-03").temporarilyClosed,
      undefined,
    );
    assert.equal(
      applyActiveEditorialClosure(event, "2026-10-04").temporarilyClosed,
      undefined,
    );
  });

  it("marks VOYVOY Monday live closed while the bar is shut", () => {
    const event: { id: string; venueSlug: string; temporarilyClosed?: boolean } =
      {
        id: "voyvoy-monday-live-music",
        venueSlug: "voyvoy-cabarete",
      };
    assert.equal(
      applyActiveEditorialClosure(event, "2026-09-20").temporarilyClosed,
      true,
    );
    assert.equal(
      applyActiveEditorialClosure(event, "2026-10-09").temporarilyClosed,
      undefined,
    );
  });

  it("keeps VOYVOY soft-reopen and later named nights listable during the pause", () => {
    const softReopen: {
      id: string;
      venueSlug: string;
      temporarilyClosed?: boolean;
    } = {
      id: "voyvoy-soft-reopening-sunset-2026-10-09",
      venueSlug: "voyvoy-cabarete",
    };
    const halloween: {
      id: string;
      venueSlug: string;
      temporarilyClosed?: boolean;
    } = {
      id: "voyvoy-halloween-session-2026-10-31",
      venueSlug: "voyvoy-cabarete",
    };
    const monday: {
      id: string;
      venueSlug: string;
      temporarilyClosed?: boolean;
    } = {
      id: "voyvoy-monday-live-music",
      venueSlug: "voyvoy-cabarete",
    };
    assert.equal(
      applyActiveEditorialClosure(softReopen, "2026-10-05").temporarilyClosed,
      undefined,
    );
    assert.equal(
      applyActiveEditorialClosure(halloween, "2026-10-05").temporarilyClosed,
      undefined,
    );
    assert.equal(
      applyActiveEditorialClosure(monday, "2026-10-05").temporarilyClosed,
      true,
    );
  });

  it("keeps Teleférico groundbreaking listable while the gondola rebuild stays closed", () => {
    const ceremony: {
      id: string;
      venueSlug: string;
      temporarilyClosed?: boolean;
    } = {
      id: "teleferico-inicio-obras-2026-10-03",
      venueSlug: "teleferico-puerto-plata",
    };
    const daily: {
      id: string;
      venueSlug: string;
      temporarilyClosed?: boolean;
    } = {
      id: "teleferico-puerto-plata-daily",
      venueSlug: "teleferico-puerto-plata",
    };
    assert.equal(
      applyActiveEditorialClosure(ceremony, "2026-09-29").temporarilyClosed,
      undefined,
    );
    assert.equal(
      applyActiveEditorialClosure(daily, "2026-09-29").temporarilyClosed,
      true,
    );
  });
});

describe("VOYVOY closure on Cabarete home", () => {
  it("surfaces the VOYVOY notice on Cabarete during the closed window", () => {
    const alerts = getHomeAlerts({
      locale: "en",
      dict,
      citySlug: "cabarete",
      now: new Date("2026-09-16T16:00:00.000Z"),
    });
    assert.ok(alerts.some((a) => a.id === "voyvoy-cabarete-closed-2026-10"));
  });

  it("stays off Puerto Plata home (Cabarete-scoped)", () => {
    const alerts = getHomeAlerts({
      locale: "en",
      dict,
      citySlug: "puerto-plata",
      now: new Date("2026-09-16T16:00:00.000Z"),
      limit: 20,
    });
    assert.ok(!alerts.some((a) => a.id === "voyvoy-cabarete-closed-2026-10"));
  });

  it("drops the VOYVOY notice on 9 October when they reopen", () => {
    const alerts = getHomeAlerts({
      locale: "en",
      dict,
      citySlug: "cabarete",
      now: new Date("2026-10-09T16:00:00.000Z"),
    });
    assert.ok(!alerts.some((a) => a.id === "voyvoy-cabarete-closed-2026-10"));
  });

  it("still shows VOYVOY closed on 8 October", () => {
    const alerts = getHomeAlerts({
      locale: "en",
      dict,
      citySlug: "cabarete",
      now: new Date("2026-10-08T16:00:00.000Z"),
    });
    assert.ok(alerts.some((a) => a.id === "voyvoy-cabarete-closed-2026-10"));
  });
});

describe("Oct 4 active closures in Before you go", () => {
  it("includes VOYVOY + Gypsy on Cabarete and Iván García on Puerto Plata", () => {
    const now = new Date("2026-10-04T16:00:00.000Z");
    const cab = getHomeAlerts({
      locale: "en",
      dict,
      citySlug: "cabarete",
      now,
    });
    const cabIds = cab.map((a) => a.id);
    assert.ok(cabIds.includes("voyvoy-cabarete-closed-2026-10"));
    assert.ok(cabIds.includes("gypsy-bowls-cabarete-remodel-2026-10"));
    assert.equal(
      cab.find((a) => a.id === "voyvoy-cabarete-closed-2026-10")?.closureStatus,
      "temporary",
    );
    assert.equal(
      cab.find((a) => a.id === "gypsy-bowls-cabarete-remodel-2026-10")?.closureStatus,
      "repair",
    );

    const pp = getHomeAlerts({
      locale: "en",
      dict,
      citySlug: "puerto-plata",
      now,
    });
    const ppIds = pp.map((a) => a.id);
    assert.ok(ppIds.includes("ivan-garcia-teatro-mantenimiento-2026"));
    assert.equal(
      pp.find((a) => a.id === "ivan-garcia-teatro-mantenimiento-2026")?.closureStatus,
      "repair",
    );
    assert.ok(!ppIds.includes("voyvoy-cabarete-closed-2026-10"));
    assert.ok(!ppIds.includes("gypsy-bowls-cabarete-remodel-2026-10"));
  });
});

describe("Atléticos Serie Final Game 3 Bonao continuation", () => {
  it("keeps a Puerto Plata watch notice for the Sunday Bonao resume", () => {
    const alert = EDITORIAL_ALERTS.find(
      (a) => a.id === "atleticos-serie-final-g3-bonao-2026-10-04",
    );
    assert.ok(alert);
    assert.equal(alert.kind, "watch");
    assert.deepEqual(alert.citySlugs, ["puerto-plata"]);
    assert.equal(isAlertActive(alert, "2026-10-03"), false);
    assert.equal(isAlertActive(alert, "2026-10-04"), true);
    assert.equal(isAlertActive(alert, "2026-10-05"), false);

    // Closures fill the default home cap — raise limit to assert city scoping.
    const pp = getHomeAlerts({
      locale: "en",
      dict,
      citySlug: "puerto-plata",
      now: new Date("2026-10-04T16:00:00.000Z"),
      limit: 20,
    });
    assert.ok(pp.some((a) => a.id === alert.id));
    assert.equal(pp[0]?.id, alert.id);

    const cab = getHomeAlerts({
      locale: "en",
      dict,
      citySlug: "cabarete",
      now: new Date("2026-10-04T16:00:00.000Z"),
      limit: 20,
    });
    assert.ok(!cab.some((a) => a.id === alert.id));
  });

  it("leaves the list after the until day", () => {
    const alerts = getHomeAlerts({
      locale: "en",
      dict,
      citySlug: "puerto-plata",
      now: new Date("2026-10-05T16:00:00.000Z"),
      limit: 20,
    });
    assert.ok(
      !alerts.some((a) => a.id === "atleticos-serie-final-g3-bonao-2026-10-04"),
    );
  });
});

describe("Zona Acapella Club closure until further notice", () => {
  it("marks the venue and Oct 4 Domingo Típico permanently closed from 2 Oct", () => {
    const venueInput: {
      slug: string;
      temporarilyClosed?: boolean;
      permanentlyClosed?: boolean;
    } = {
      slug: "zona-acapella-club",
    };
    assert.equal(
      applyActiveEditorialClosureToVenue(venueInput, "2026-10-01")
        .permanentlyClosed,
      undefined,
    );
    assert.equal(
      applyActiveEditorialClosureToVenue(venueInput, "2026-10-02")
        .permanentlyClosed,
      true,
    );
    assert.equal(
      applyActiveEditorialClosureToVenue(venueInput, "2026-10-02")
        .temporarilyClosed,
      undefined,
    );
    assert.equal(
      applyActiveEditorialClosureToVenue(venueInput, "2026-11-01")
        .permanentlyClosed,
      true,
    );

    const event: {
      id: string;
      venueSlug: string;
      temporarilyClosed?: boolean;
      permanentlyClosed?: boolean;
    } = {
      id: "chiche-almonte-zona-acapella-2026-10-04",
      venueSlug: "zona-acapella-club",
    };
    assert.equal(
      applyActiveEditorialClosure(event, "2026-10-04").permanentlyClosed,
      true,
    );
  });

  it("uses Closed badge, compact summary, and no reopen line", () => {
    const editorial = EDITORIAL_ALERTS.find(
      (a) => a.id === "zona-acapella-club-closed-2026-10",
    );
    assert.ok(editorial);
    assert.equal(editorial.closureStatus, "closed");
    assert.equal(editorial.reopensOn, undefined);
    assert.ok(editorial.summary.en.length < 80);

    const pp = getHomeAlerts({
      locale: "en",
      dict,
      citySlug: "puerto-plata",
      now: new Date("2026-10-02T16:00:00.000Z"),
      limit: 20,
    });
    const alert = pp.find((a) => a.id === "zona-acapella-club-closed-2026-10");
    assert.ok(alert);
    assert.equal(alert.closureStatus, "closed");
    assert.equal(alert.reopensLabel, undefined);
    assert.equal(alert.summary, "Until further notice — check @acapella.pop.");
  });

  it("surfaces on Puerto Plata home and stays off Cabarete", () => {
    const pp = getHomeAlerts({
      locale: "en",
      dict,
      citySlug: "puerto-plata",
      now: new Date("2026-10-02T16:00:00.000Z"),
    });
    assert.ok(pp.some((a) => a.id === "zona-acapella-club-closed-2026-10"));

    const cab = getHomeAlerts({
      locale: "en",
      dict,
      citySlug: "cabarete",
      now: new Date("2026-10-02T16:00:00.000Z"),
    });
    assert.ok(!cab.some((a) => a.id === "zona-acapella-club-closed-2026-10"));
  });
});

describe("Mecla'o Rooftop farewell after New Year’s", () => {
  it("shows a Puerto Plata watch through 31 Dec without marking the venue closed", () => {
    const watch = EDITORIAL_ALERTS.find(
      (a) => a.id === "meclao-rooftop-closing-nye-2026",
    );
    assert.ok(watch);
    assert.equal(watch.kind, "watch");
    assert.equal(isAlertActive(watch, "2026-12-18"), true);
    assert.equal(isAlertActive(watch, "2026-12-31"), true);
    assert.equal(isAlertActive(watch, "2027-01-01"), false);

    const venueInput: { slug: string; temporarilyClosed?: boolean } = {
      slug: "meclao-rooftop",
    };
    assert.equal(
      applyActiveEditorialClosureToVenue(venueInput, "2026-12-18")
        .temporarilyClosed,
      undefined,
    );

    const pp = getHomeAlerts({
      locale: "en",
      dict,
      citySlug: "puerto-plata",
      now: new Date("2026-12-18T16:00:00.000Z"),
      limit: 20,
    });
    assert.ok(pp.some((a) => a.id === "meclao-rooftop-closing-nye-2026"));

    const cab = getHomeAlerts({
      locale: "en",
      dict,
      citySlug: "cabarete",
      now: new Date("2026-12-18T16:00:00.000Z"),
      limit: 20,
    });
    assert.ok(!cab.some((a) => a.id === "meclao-rooftop-closing-nye-2026"));
  });

  it("switches to Permanently closed on venue and events from 1 Jan 2027", () => {
    const closed = EDITORIAL_ALERTS.find(
      (a) => a.id === "meclao-rooftop-closed-2027",
    );
    assert.ok(closed);
    assert.equal(closed.kind, "closure");
    assert.equal(closed.closureStatus, "closed");
    assert.equal(closed.reopensOn, undefined);
    assert.equal(isAlertActive(closed, "2026-12-31"), false);
    assert.equal(isAlertActive(closed, "2027-01-01"), true);

    const venue = applyActiveEditorialClosureToVenue(
      {
        slug: "meclao-rooftop",
        temporarilyClosed: undefined as boolean | undefined,
        permanentlyClosed: undefined as boolean | undefined,
      },
      "2027-01-01",
    );
    assert.equal(venue.permanentlyClosed, true);
    assert.equal(venue.temporarilyClosed, undefined);

    const liveNights = applyActiveEditorialClosure(
      {
        id: "meclao-rooftop-live-nights",
        venueSlug: "meclao-rooftop",
        temporarilyClosed: undefined as boolean | undefined,
        permanentlyClosed: undefined as boolean | undefined,
      },
      "2027-01-01",
    );
    assert.equal(liveNights.permanentlyClosed, true);
    assert.equal(liveNights.temporarilyClosed, undefined);

    const pp = getHomeAlerts({
      locale: "en",
      dict,
      citySlug: "puerto-plata",
      now: new Date("2027-01-01T16:00:00.000Z"),
      limit: 20,
    });
    const alert = pp.find((a) => a.id === "meclao-rooftop-closed-2027");
    assert.ok(alert);
    assert.equal(alert.closureStatus, "closed");
    assert.ok(!pp.some((a) => a.id === "meclao-rooftop-closing-nye-2026"));
  });
});
