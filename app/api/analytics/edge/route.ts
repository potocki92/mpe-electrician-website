import { NextRequest, NextResponse } from "next/server";
import { TrackEvent } from "@/lib/analytics/types";
import { enrichEventsWithGeo } from "@/lib/analytics/enrich";

export const runtime = "edge";

/**
 * Edge API endpoint for analytics events.
 *
 * Receives events from frontend,
 * enriches them with geo,
 * forwards to internal Node store endpoint.
 */
export async function POST(req: NextRequest) {
  let events: TrackEvent[];

  // 1️⃣ Parse JSON
  try {
    const body = await req.json();

    if (!Array.isArray(body)) {
      throw new Error("Expected array of events");
    }

    events = body;
  } catch (err) {
    console.warn("[Analytics][Edge] Invalid JSON", err);
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // 2️⃣ Build geo
  const geo = {
    country: req.headers.get("x-vercel-ip-country") ?? "unknown",
    region: req.headers.get("x-vercel-ip-country-region") ?? "unknown",
    city: req.headers.get("x-vercel-ip-city") ?? "unknown",
  };

  const enrichedEvents = enrichEventsWithGeo(events, geo);

  // 3️⃣ Forward to store
  try {
    const url = new URL("/api/analytics/store", req.url);

    const res = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-internal-analytics": "true",
      },
      body: JSON.stringify(enrichedEvents),
    });

    if (!res.ok) {
      throw new Error(`Store failed with status ${res.status}`);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[Analytics][Edge] Forward failed", err);

    return NextResponse.json(
      { error: "Analytics store request failed" },
      { status: 500 },
    );
  }
}