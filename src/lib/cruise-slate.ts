import { mkdirSync, readFileSync, writeFileSync } from "fs";
import path from "path";
import { FieldValue } from "firebase-admin/firestore";
import {
  applyCruiseSlate,
  bundledCruiseSlate,
  type CruisePortSlug,
  type CruiseSlate,
  type DatedCruiseCall,
} from "@/lib/cruise";
import { getFirestoreDb, isFirebaseConfigured } from "@/lib/firebase/admin";
import { revalidatePublicEvents } from "@/lib/revalidate-public-events";

const CRUISE_SLATE_COLLECTION = "ops";
const CRUISE_SLATE_DOC = "cruiseSlate";
/** Aligned with ISR revalidate; writeCruiseSlate invalidates immediately. */
const CRUISE_SLATE_CACHE_TTL_MS = 120_000;
const LOCAL_SLATE_PATH = path.join(process.cwd(), ".data", "cruise-slate.json");
const MAX_CALLS = 500;
const DATE_ISO = /^\d{4}-\d{2}-\d{2}$/;
const MONTH_ISO = /^\d{4}-\d{2}$/;
const CLOCK = /^([01]?\d|2[0-3]):([0-5]\d)$/;

export type CruiseSlateWriteInput = {
  months?: unknown;
  calls?: unknown;
  source?: unknown;
};

let slateCache: { slate: CruiseSlate; fetchedAt: number } | null = null;
let slateInflight: Promise<CruiseSlate> | null = null;

function isCruisePort(value: unknown): value is CruisePortSlug {
  return value === "taino-bay" || value === "amber-cove";
}

function shipSlug(ship: string): string {
  return ship
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function parseClockMinutes(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) {
    const minutes = Math.round(value);
    if (minutes < 0 || minutes >= 24 * 60) return null;
    return minutes;
  }
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  const match = CLOCK.exec(trimmed);
  if (!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

function parseCall(raw: unknown, index: number): DatedCruiseCall | string {
  if (!raw || typeof raw !== "object") {
    return `calls[${index}] must be an object`;
  }
  const row = raw as Record<string, unknown>;
  const date = typeof row.date === "string" ? row.date.trim() : "";
  if (!DATE_ISO.test(date)) return `calls[${index}].date must be YYYY-MM-DD`;
  if (!isCruisePort(row.port)) {
    return `calls[${index}].port must be taino-bay or amber-cove`;
  }
  const ship = typeof row.ship === "string" ? row.ship.trim() : "";
  if (!ship || ship.length > 80) {
    return `calls[${index}].ship is required`;
  }
  const arriveMinutes = parseClockMinutes(row.arriveMinutes ?? row.arrive);
  const sailMinutes = parseClockMinutes(row.sailMinutes ?? row.sail);
  if (arriveMinutes == null) {
    return `calls[${index}] needs arrive or arriveMinutes`;
  }
  if (sailMinutes == null) {
    return `calls[${index}] needs sail or sailMinutes`;
  }
  if (sailMinutes <= arriveMinutes) {
    return `calls[${index}] sail must be after arrive`;
  }
  const aboardRaw = row.allAboardMinutes ?? row.allAboard;
  const allAboardMinutes =
    aboardRaw == null ? sailMinutes - 30 : parseClockMinutes(aboardRaw);
  if (allAboardMinutes == null) {
    return `calls[${index}].allAboard is invalid`;
  }
  const slug = shipSlug(ship);
  if (!slug) return `calls[${index}].ship is invalid`;
  const id =
    typeof row.id === "string" && row.id.trim()
      ? row.id.trim()
      : `${row.port}-${date}-${slug}`;
  return {
    id,
    date,
    port: row.port,
    ship,
    arriveMinutes,
    sailMinutes,
    allAboardMinutes,
  };
}

function parseMonths(raw: unknown, calls: readonly DatedCruiseCall[]): string[] | string {
  if (raw == null) {
    return [...new Set(calls.map((call) => call.date.slice(0, 7)))].sort();
  }
  if (!Array.isArray(raw) || raw.length === 0) {
    return "months must be a non-empty YYYY-MM list";
  }
  const months: string[] = [];
  for (const value of raw) {
    if (typeof value !== "string" || !MONTH_ISO.test(value.trim())) {
      return "months must be YYYY-MM strings";
    }
    months.push(value.trim());
  }
  return [...new Set(months)].sort();
}

/** Validate a posted slate. Months default to the months present on calls. */
export function parseCruiseSlatePayload(
  body: unknown,
): { ok: true; slate: Omit<CruiseSlate, "source" | "updatedAt"> & { note: string } } | { ok: false; error: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "JSON object required" };
  }
  const input = body as CruiseSlateWriteInput;
  if (!Array.isArray(input.calls)) {
    return { ok: false, error: "calls must be an array" };
  }
  if (input.calls.length > MAX_CALLS) {
    return { ok: false, error: `calls cannot exceed ${MAX_CALLS}` };
  }
  const calls: DatedCruiseCall[] = [];
  const seen = new Set<string>();
  for (let i = 0; i < input.calls.length; i++) {
    const parsed = parseCall(input.calls[i], i);
    if (typeof parsed === "string") return { ok: false, error: parsed };
    if (seen.has(parsed.id)) {
      return { ok: false, error: `duplicate call id ${parsed.id}` };
    }
    seen.add(parsed.id);
    calls.push(parsed);
  }
  calls.sort(
    (a, b) =>
      a.date.localeCompare(b.date) ||
      a.port.localeCompare(b.port) ||
      a.arriveMinutes - b.arriveMinutes ||
      a.ship.localeCompare(b.ship),
  );
  const months = parseMonths(input.months, calls);
  if (typeof months === "string") return { ok: false, error: months };
  const note =
    typeof input.source === "string" && input.source.trim()
      ? input.source.trim().slice(0, 160)
      : "runtime slate";
  return { ok: true, slate: { months, calls, note } };
}

function normalizeStoredSlate(
  raw: unknown,
  source: CruiseSlate["source"],
): CruiseSlate | null {
  const parsed = parseCruiseSlatePayload(raw);
  if (!parsed.ok) return null;
  const updatedAt =
    raw &&
    typeof raw === "object" &&
    typeof (raw as { updatedAt?: unknown }).updatedAt === "string" &&
    (raw as { updatedAt: string }).updatedAt
      ? (raw as { updatedAt: string }).updatedAt
      : new Date().toISOString();
  return {
    months: parsed.slate.months,
    calls: parsed.slate.calls,
    updatedAt,
    source,
  };
}

function readLocalCruiseSlate(): CruiseSlate | null {
  if (process.env.NODE_ENV === "production") return null;
  try {
    const raw = JSON.parse(readFileSync(LOCAL_SLATE_PATH, "utf8")) as unknown;
    return normalizeStoredSlate(raw, "file");
  } catch {
    return null;
  }
}

function writeLocalCruiseSlate(slate: CruiseSlate): void {
  mkdirSync(path.dirname(LOCAL_SLATE_PATH), { recursive: true });
  writeFileSync(LOCAL_SLATE_PATH, JSON.stringify(slate, null, 2));
}

async function readFirestoreCruiseSlate(): Promise<CruiseSlate | null> {
  const db = getFirestoreDb();
  if (!db) return null;
  try {
    const snap = await db
      .collection(CRUISE_SLATE_COLLECTION)
      .doc(CRUISE_SLATE_DOC)
      .get();
    if (!snap.exists) return null;
    return normalizeStoredSlate(snap.data(), "firestore");
  } catch (err) {
    console.error("readFirestoreCruiseSlate:", err);
    return null;
  }
}

async function loadCruiseSlateUncached(): Promise<CruiseSlate> {
  if (process.env.NEXT_PHASE === "phase-production-build") {
    return bundledCruiseSlate();
  }
  // Local JSON wins in development so a laptop refresh cannot overwrite
  // the live Firestore slate used by production.
  const local = readLocalCruiseSlate();
  if (local) return local;
  if (isFirebaseConfigured()) {
    const fromDb = await readFirestoreCruiseSlate();
    if (fromDb) return fromDb;
  }
  return bundledCruiseSlate();
}

export function invalidateCruiseSlateCache(): void {
  slateCache = null;
  slateInflight = null;
}

/**
 * Load the live slate (Firestore, then local JSON, then the bundled seed)
 * and apply it for sync cruise lookups in this process.
 */
export async function ensureCruiseSlate(): Promise<CruiseSlate> {
  const now = Date.now();
  if (slateCache && now - slateCache.fetchedAt < CRUISE_SLATE_CACHE_TTL_MS) {
    applyCruiseSlate(slateCache.slate);
    return slateCache.slate;
  }
  if (!slateInflight) {
    slateInflight = (async () => {
      const slate = await loadCruiseSlateUncached();
      slateCache = { slate, fetchedAt: Date.now() };
      return slate;
    })().finally(() => {
      slateInflight = null;
    });
  }
  const slate = await slateInflight;
  applyCruiseSlate(slate);
  return slate;
}

export async function writeCruiseSlate(
  body: unknown,
): Promise<
  | { ok: true; slate: CruiseSlate }
  | { ok: false; status: number; error: string }
> {
  const parsed = parseCruiseSlatePayload(body);
  if (!parsed.ok) return { ok: false, status: 400, error: parsed.error };

  const updatedAt = new Date().toISOString();
  const useLocalFile = process.env.NODE_ENV === "development";
  const slate: CruiseSlate = {
    months: parsed.slate.months,
    calls: parsed.slate.calls,
    updatedAt,
    source: useLocalFile ? "file" : "firestore",
  };

  if (useLocalFile) {
    try {
      writeLocalCruiseSlate(slate);
    } catch (err) {
      console.error("writeLocalCruiseSlate:", err);
      return { ok: false, status: 500, error: "Could not save local cruise slate" };
    }
  } else if (isFirebaseConfigured()) {
    const db = getFirestoreDb();
    if (!db) {
      return { ok: false, status: 503, error: "Firebase not available" };
    }
    try {
      await db.collection(CRUISE_SLATE_COLLECTION).doc(CRUISE_SLATE_DOC).set({
        months: slate.months,
        calls: slate.calls,
        source: parsed.slate.note,
        updatedAt,
        updatedAtServer: FieldValue.serverTimestamp(),
      });
    } catch (err) {
      console.error("writeCruiseSlate:", err);
      return { ok: false, status: 500, error: "Could not save cruise slate" };
    }
  } else {
    return {
      ok: false,
      status: 503,
      error: "Firebase not configured",
    };
  }

  invalidateCruiseSlateCache();
  slateCache = { slate, fetchedAt: Date.now() };
  applyCruiseSlate(slate);
  revalidatePublicEvents();
  return { ok: true, slate };
}
