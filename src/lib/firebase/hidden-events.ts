import { FieldValue } from "firebase-admin/firestore";
import { getFirestoreDb, isFirebaseConfigured } from "./admin";
import { revalidatePublicEvents } from "@/lib/revalidate-public-events";

export type HiddenEventRecord = {
  id: string;
  title: string;
  hiddenAt: string;
};

const HIDDEN_EVENTS_COLLECTION = "hiddenEvents";
/** Writes invalidate immediately; 60s avoids repeat Firestore reads on bursts. */
const HIDDEN_IDS_CACHE_TTL_MS = 60_000;

let hiddenIdsCache: { ids: Set<string>; fetchedAt: number } | null = null;
let hiddenIdsInflight: Promise<Set<string>> | null = null;

export function invalidateHiddenEventIdsCache(): void {
  hiddenIdsCache = null;
  hiddenIdsInflight = null;
  revalidatePublicEvents();
}

export { isFirebaseConfigured };

/** Process-local short cache — hide/unhide should land within seconds. */
export async function fetchHiddenEventIds(): Promise<Set<string>> {
  const now = Date.now();
  if (
    hiddenIdsCache &&
    now - hiddenIdsCache.fetchedAt < HIDDEN_IDS_CACHE_TTL_MS
  ) {
    return hiddenIdsCache.ids;
  }
  if (hiddenIdsInflight) return hiddenIdsInflight;

  hiddenIdsInflight = (async () => {
    const db = getFirestoreDb();
    if (!db) {
      const empty = new Set<string>();
      hiddenIdsCache = { ids: empty, fetchedAt: Date.now() };
      return empty;
    }
    try {
      const snap = await db.collection(HIDDEN_EVENTS_COLLECTION).get();
      const ids = new Set<string>();
      for (const doc of snap.docs) {
        if (doc.id) ids.add(doc.id);
      }
      hiddenIdsCache = { ids, fetchedAt: Date.now() };
      return ids;
    } catch (err) {
      console.error("fetchHiddenEventIds:", err);
      return hiddenIdsCache?.ids ?? new Set<string>();
    } finally {
      hiddenIdsInflight = null;
    }
  })();

  return hiddenIdsInflight;
}

export async function isEventLiveHidden(id: string): Promise<boolean> {
  const trimmed = id.trim();
  if (!trimmed) return false;
  const ids = await fetchHiddenEventIds();
  return ids.has(trimmed);
}

export async function listHiddenEvents(
  limit = 100,
): Promise<HiddenEventRecord[]> {
  const db = getFirestoreDb();
  if (!db) return [];

  try {
    const snap = await db.collection(HIDDEN_EVENTS_COLLECTION).get();
    const rows: HiddenEventRecord[] = [];
    for (const doc of snap.docs) {
      const data = doc.data() as {
        title?: unknown;
        hiddenAt?: unknown;
      };
      rows.push({
        id: doc.id,
        title:
          typeof data.title === "string" && data.title.trim()
            ? data.title.trim()
            : doc.id,
        hiddenAt:
          typeof data.hiddenAt === "string" && data.hiddenAt
            ? data.hiddenAt
            : "",
      });
    }
    rows.sort((a, b) => b.hiddenAt.localeCompare(a.hiddenAt));
    return rows.slice(0, limit);
  } catch (err) {
    console.error("listHiddenEvents:", err);
    return [];
  }
}

export async function hideEventLive(
  id: string,
  title?: string,
): Promise<boolean> {
  const trimmed = id.trim();
  if (!trimmed) return false;
  const db = getFirestoreDb();
  if (!db) return false;

  try {
    await db
      .collection(HIDDEN_EVENTS_COLLECTION)
      .doc(trimmed)
      .set(
        {
          title: title?.trim() || trimmed,
          hiddenAt: new Date().toISOString(),
          updatedAt: FieldValue.serverTimestamp(),
        },
        { merge: true },
      );
    invalidateHiddenEventIdsCache();
    return true;
  } catch (err) {
    console.error("hideEventLive:", err);
    return false;
  }
}

export async function unhideEventLive(id: string): Promise<boolean> {
  const trimmed = id.trim();
  if (!trimmed) return false;
  const db = getFirestoreDb();
  if (!db) return false;

  try {
    await db.collection(HIDDEN_EVENTS_COLLECTION).doc(trimmed).delete();
    invalidateHiddenEventIdsCache();
    return true;
  } catch (err) {
    console.error("unhideEventLive:", err);
    return false;
  }
}
