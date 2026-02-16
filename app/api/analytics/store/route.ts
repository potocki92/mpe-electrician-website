import { NextRequest, NextResponse } from "next/server";

import { TrackEventWithGeo } from "@/lib/analytics";
import { createAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs"; // Node.js runtime na Vercel
/**
 * Node.js API endpoint do zapisywania eventów analitycznych w Supabase
 *
 * Endpoint wymaga nagłówka `x-internal-analytics=true` od edge API
 */
export async function POST(req: NextRequest) {
  const supabase = createAdminClient();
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
    const { error } = await supabase.from("analytics_events").insert(
      events.map((e) => ({
        event_type: e.event,
        page: "page" in e ? e.page : null,
        device: "device" in e ? e.device : null,
        session_id: "sessionId" in e ? e.sessionId : null,
        country: e.geo?.country ?? "unknown",
        region: e.geo?.region ?? "unknown",
        city: e.geo?.city ?? "unknown",
      })),
    );

    if (error) {
      console.error("[Analytics][Supabase] Database insert failed", error, {
        payload: events,
      });
      return NextResponse.json(
        { error: "Database insert failed" },
        { status: 500 },
      );
    }

    console.info("[Analytics][Supabase] Event saved successfully", {
      payload: events,
    });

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
