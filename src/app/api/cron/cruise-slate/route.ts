import { NextRequest, NextResponse } from "next/server";
import { checkCronSecret } from "@/lib/ops-auth";
import { ensureCruiseSlate, writeCruiseSlate } from "@/lib/cruise-slate";

export const dynamic = "force-dynamic";

/**
 * Runtime Puerto Plata cruise slate. A write updates ships without a deploy.
 *
 * GET  — current slate (Authorization: Bearer CRON_SECRET)
 * POST — replace the slate. Body: { months?: string[], calls: [...], source?: string }
 */
export async function GET(request: NextRequest) {
  if (!checkCronSecret(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const slate = await ensureCruiseSlate();
  return NextResponse.json({
    source: slate.source,
    updatedAt: slate.updatedAt,
    months: slate.months,
    calls: slate.calls,
    count: slate.calls.length,
  });
}

export async function POST(request: NextRequest) {
  if (!checkCronSecret(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const result = await writeCruiseSlate(body);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }
  return NextResponse.json({
    success: true,
    source: result.slate.source,
    updatedAt: result.slate.updatedAt,
    months: result.slate.months,
    count: result.slate.calls.length,
  });
}
