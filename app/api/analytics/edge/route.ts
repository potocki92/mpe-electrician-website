import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";

/**
 * Edge API endpoint for analytics events.
 *
 * Receives events from the frontend analytics module, enriches them with geo info,
 * and forwards them to the internal store endpoint.
 */
export async function POST(req: NextRequest) {
  let events: any[];

  // 1️⃣ Parse JSON safely
  try {
    const body = await req.json();
    // body musi być tablicą eventów
    if (!Array.isArray(body)) {
      throw new Error("Expected an array of events");
    }
    events = body;
  } catch (err) {
    console.warn("[Analytics][Edge] Invalid JSON received", err);
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // 2️⃣ Enrich each event with geo info
  const geo = {
    country: req.headers.get("x-vercel-ip-country") ?? "unknown",
    region: req.headers.get("x-vercel-ip-country-region") ?? "unknown",
    city: req.headers.get("x-vercel-ip-city") ?? "unknown",
  };

  const enrichedEvents = events.map((e) => ({
    ...e,
    geo,
    timestamp: e.timestamp ?? new Date().toISOString(),
    sessionId: e.sessionId ?? "::1",
  }));

  // 3️⃣ Forward events to internal store
  try {
    const url = new URL("/api/analytics/store", req.url);
    const res = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-internal-analytics": "true",
      },
      body: JSON.stringify(enrichedEvents), // ✅ tablica eventów
    });

    if (!res.ok) {
      const text = await res.text();
      console.error(
        `[Analytics][Edge] Store request failed: status=${res.status} body=${text}`,
        { payload: enrichedEvents }
      );
      return NextResponse.json(
        { error: "Store analytics failed" },
        { status: 500 }
      );
    }

    console.info("[Analytics][Edge] Events successfully forwarded", {
      payload: enrichedEvents,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[Analytics][Edge] Store request threw an error", {
      error: err,
      payload: enrichedEvents,
    });
    return NextResponse.json(
      { error: "Analytics store request failed" },
      { status: 500 }
    );
  }
}
