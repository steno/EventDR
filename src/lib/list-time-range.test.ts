import assert from "node:assert/strict";
import { describe, it, beforeEach } from "node:test";
import {
  getListTimeRange,
  parseListTimeRange,
  resetListTimeRangeMemoryForTests,
  resetListTimeRangeToAll,
  syncListTimeRangeForCategory,
  writeListTimeRange,
  LIST_TIME_RANGE_CATEGORY_KEY,
  LIST_TIME_RANGE_STORAGE_KEY,
} from "./list-time-range";

function installSessionStorageMock() {
  const store = new Map<string, string>();
  const sessionStorage = {
    getItem(key: string) {
      return store.has(key) ? store.get(key)! : null;
    },
    setItem(key: string, value: string) {
      store.set(key, value);
    },
    removeItem(key: string) {
      store.delete(key);
    },
    clear() {
      store.clear();
    },
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (global as any).window = { sessionStorage };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (global as any).sessionStorage = sessionStorage;
  return store;
}

describe("parseListTimeRange", () => {
  it("keeps a valid time chip", () => {
    assert.equal(parseListTimeRange("today"), "today");
    assert.equal(parseListTimeRange("week"), "week");
    assert.equal(parseListTimeRange("weekend"), "weekend");
  });

  it("falls back to All for missing or unknown values", () => {
    assert.equal(parseListTimeRange(null), "all");
    assert.equal(parseListTimeRange("month"), "all");
  });
});

describe("syncListTimeRangeForCategory", () => {
  beforeEach(() => {
    resetListTimeRangeMemoryForTests();
    installSessionStorageMock();
  });

  it("keeps the time chip when the category scope stays the same", () => {
    writeListTimeRange("today");
    syncListTimeRangeForCategory("music");
    assert.equal(getListTimeRange(), "today");

    syncListTimeRangeForCategory("music");
    assert.equal(getListTimeRange(), "today");
    assert.equal(
      sessionStorage.getItem(LIST_TIME_RANGE_CATEGORY_KEY),
      "music",
    );
  });

  it("keeps the time chip when the category scope changes", () => {
    writeListTimeRange("weekend");
    syncListTimeRangeForCategory("music");
    assert.equal(getListTimeRange(), "weekend");

    syncListTimeRangeForCategory("parties");
    assert.equal(getListTimeRange(), "weekend");
    assert.equal(
      sessionStorage.getItem(LIST_TIME_RANGE_STORAGE_KEY),
      "weekend",
    );
    assert.equal(
      sessionStorage.getItem(LIST_TIME_RANGE_CATEGORY_KEY),
      "parties",
    );
  });

  it("keeps the time chip when entering a category from unscoped lists", () => {
    writeListTimeRange("tomorrow");
    syncListTimeRangeForCategory("");
    assert.equal(getListTimeRange(), "tomorrow");

    syncListTimeRangeForCategory("concert");
    assert.equal(getListTimeRange(), "tomorrow");
  });

  it("resetListTimeRangeToAll clears a stale chip for the same category", () => {
    writeListTimeRange("today");
    syncListTimeRangeForCategory("music");
    resetListTimeRangeToAll();
    assert.equal(getListTimeRange(), "all");
    syncListTimeRangeForCategory("music");
    assert.equal(getListTimeRange(), "all");
  });

  it("forces All when landing on christmas from another scope", () => {
    writeListTimeRange("weekend");
    syncListTimeRangeForCategory("music");
    assert.equal(getListTimeRange(), "weekend");

    syncListTimeRangeForCategory("christmas");
    assert.equal(getListTimeRange(), "all");
    assert.equal(
      sessionStorage.getItem(LIST_TIME_RANGE_STORAGE_KEY),
      "all",
    );
  });

  it("keeps a christmas chip while staying on christmas", () => {
    writeListTimeRange("all");
    syncListTimeRangeForCategory("christmas");
    writeListTimeRange("today");
    syncListTimeRangeForCategory("christmas");
    assert.equal(getListTimeRange(), "today");
  });

  it("forces All on a cold christmas land with a stale session chip", () => {
    writeListTimeRange("today");
    syncListTimeRangeForCategory("christmas");
    assert.equal(getListTimeRange(), "all");
  });
});
