import { NextRequest, NextResponse } from "next/server";
import { checkModeratorAuth } from "@/lib/ops-auth";
import {
  fetchPendingEvents,
  fetchApprovedEvents,
  fetchRejectedEvents,
  moderateEvent,
  deleteEvent,
  isFirebaseConfigured,
} from "@/lib/firebase/events";
import {
  hideEventLive,
  listHiddenEvents,
  unhideEventLive,
} from "@/lib/firebase/hidden-events";
import { findNearDuplicate } from "@/lib/ingest-dedupe";
import { materializeEventDates } from "@/lib/event-dates";
import { getFallbackEventById } from "@/lib/fallback-events";
import { parseEventIdInput } from "@/lib/live-hidden-events";
import type { Event } from "@/lib/types";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const LIVE_LIMIT = 30;
const REJECTED_LIMIT = 30;
const HIDDEN_LIMIT = 100;

function isCommunityListing(event: Event): boolean {
  return event.sourceType === "community" || Boolean(event.communitySubmitted);
}

function unauthorizedResponse(reason: "not_configured" | "unauthorized") {
  if (reason === "not_configured") {
    return NextResponse.json(
      { error: "Moderator not configured", code: "not_configured" },
      { status: 401 },
    );
  }
  return NextResponse.json(
    { error: "Unauthorized", code: "unauthorized" },
    { status: 401 },
  );
}

function withDuplicates(pending: Event[], approved: Event[]) {
  return pending.map((event) => {
    const others = [
      ...approved,
      ...pending.filter((p) => p.id !== event.id),
    ];
    const match = findNearDuplicate(event, others);
    return {
      ...event,
      duplicateOf: match
        ? {
            id: match.id,
            title: match.title,
            status: match.status ?? "unknown",
            score: match.score,
          }
        : null,
    };
  });
}

/**
 * Live inbox = community submissions that are still upcoming/today.
 * Do not fill with crawl/seed Firestore copies — those look like “old posts”.
 */
function pickLiveCommunity(approved: Event[], limit: number): Event[] {
  const community = approved.filter(isCommunityListing);
  const stillLive = materializeEventDates(community);
  return stillLive
    .sort((a, b) => {
      const byDate = b.date.localeCompare(a.date);
      if (byDate !== 0) return byDate;
      return b.id.localeCompare(a.id);
    })
    .slice(0, limit);
}

export async function GET(request: NextRequest) {
  const auth = checkModeratorAuth(request);
  if (!auth.ok) return unauthorizedResponse(auth.reason);
  if (!isFirebaseConfigured()) {
    return NextResponse.json({ error: "Firebase not configured" }, { status: 503 });
  }
  const [pending, approved, rejectedAll, hidden] = await Promise.all([
    fetchPendingEvents(),
    fetchApprovedEvents(),
    fetchRejectedEvents(80),
    listHiddenEvents(HIDDEN_LIMIT),
  ]);

  // Drop ended one-offs from the pending inbox so stale submissions don't pile up.
  const pendingFresh = materializeEventDates(pending, new Date(), {
    includePastOneOffs: false,
  });
  const events = withDuplicates(pendingFresh, approved);
  const live = pickLiveCommunity(approved, LIVE_LIMIT);
  const rejected = rejectedAll
    .filter(isCommunityListing)
    .slice(0, REJECTED_LIMIT);

  return NextResponse.json({
    events,
    pending: events,
    live,
    rejected,
    hidden,
    count: events.length,
    liveCount: live.length,
    rejectedCount: rejected.length,
    hiddenCount: hidden.length,
  });
}

export async function POST(request: NextRequest) {
  const auth = checkModeratorAuth(request);
  if (!auth.ok) return unauthorizedResponse(auth.reason);
  if (!isFirebaseConfigured()) {
    return NextResponse.json({ error: "Firebase not configured" }, { status: 503 });
  }

  const body = (await request.json()) as {
    id?: string;
    title?: string;
    action?:
      | "approve"
      | "reject"
      | "delete"
      | "reject-all-pending"
      | "hide"
      | "unhide";
  };
  if (!body.action) {
    return NextResponse.json({ error: "Missing action" }, { status: 400 });
  }

  if (body.action === "reject-all-pending") {
    const pending = await fetchPendingEvents();
    let rejected = 0;
    let failed = 0;
    for (const event of pending) {
      const ok = await moderateEvent(event.id, "rejected");
      if (ok) rejected += 1;
      else failed += 1;
    }
    return NextResponse.json({
      success: true,
      action: "reject-all-pending",
      rejected,
      failed,
    });
  }

  const id = parseEventIdInput(body.id ?? "");
  if (!id) {
    return NextResponse.json({ error: "Missing id or action" }, { status: 400 });
  }

  if (body.action === "hide") {
    const seed = getFallbackEventById(id, "en");
    const title =
      (typeof body.title === "string" && body.title.trim()) ||
      seed?.title ||
      id;
    const ok = await hideEventLive(id, title);
    if (!ok) {
      return NextResponse.json({ error: "Hide failed" }, { status: 500 });
    }
    return NextResponse.json({ success: true, id, hidden: true, title });
  }

  if (body.action === "unhide") {
    const ok = await unhideEventLive(id);
    if (!ok) {
      return NextResponse.json({ error: "Unhide failed" }, { status: 500 });
    }
    return NextResponse.json({ success: true, id, hidden: false });
  }

  if (body.action === "delete") {
    const ok = await deleteEvent(id);
    if (!ok) {
      return NextResponse.json({ error: "Delete failed" }, { status: 500 });
    }
    return NextResponse.json({ success: true, id, deleted: true });
  }

  if (body.action !== "approve" && body.action !== "reject") {
    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  }

  const status = body.action === "approve" ? "approved" : "rejected";
  const ok = await moderateEvent(id, status);
  if (!ok) {
    return NextResponse.json({ error: "Moderation failed" }, { status: 500 });
  }
  return NextResponse.json({ success: true, id, status });
}
