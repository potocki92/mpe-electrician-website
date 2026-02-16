import { NextRequest, NextResponse } from "next/server";

import { TrackEventWithGeo } from "@/lib/analytics";
import {
  storeAnalyticsEvents,
} from "@/lib/analytics/analytics.service";

export const runtime = "nodejs"; // Node.js runtime na Vercel
/**
 * Node.js API endpoint do zapisywania eventów analitycznych w Supabase
 *
 * Endpoint wymaga nagłówka `x-internal-analytics=true` od edge API
 */
export async function POST(req: NextRequest) {
  // 1️⃣ Autoryzacja
  if (req.headers.get("x-internal-analytics") !== "true") {
    console.warn("[Analytics][Supabase] Forbidden request blocked");
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  // 2️⃣ Parsowanie JSON
  let events: TrackEventWithGeo[];

  try {
    events = await req.json();

    if (!Array.isArray(events)) {
      throw new Error("Expected an array of events");
    }
  } catch (err) {
    console.warn("[Analytics][Supabase] Invalid JSON received", err);
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // 3️⃣ Wstawienie eventu do Supabase
  try {
    await storeAnalyticsEvents(events);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[Analytics][Supabase] Insert request threw an error", {
      error: err,
      payload: events,
    });
    return NextResponse.json(
      { error: "Database insert failed" },
      { status: 500 },
    );
  }
}
