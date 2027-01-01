import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isHolidayHoursWindow } from "./holiday-hours-notice";

describe("isHolidayHoursWindow", () => {
  it("opens on New Year’s Eve AST and stays through 3 January", () => {
    assert.equal(
      isHolidayHoursWindow(new Date("2026-12-31T04:30:00.000Z")),
      true,
    );
    assert.equal(
      isHolidayHoursWindow(new Date("2027-01-03T16:00:00.000Z")),
      true,
    );
    assert.equal(
      isHolidayHoursWindow(new Date("2027-01-04T03:30:00.000Z")),
      true,
    );
  });

  it("stays off the day before and the day after the window", () => {
    assert.equal(
      isHolidayHoursWindow(new Date("2026-12-31T03:30:00.000Z")),
      false,
    );
    assert.equal(
      isHolidayHoursWindow(new Date("2027-01-04T04:30:00.000Z")),
      false,
    );
  });
});
