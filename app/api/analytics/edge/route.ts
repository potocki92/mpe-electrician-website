import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";

/**
 * Edge API endpoint for analytics events.
 *
 * Receives events from the frontend analytics module, enriches them with geo info,
 * and forwards them to the internal store endpoint.
 *
 * @param req - NextRequest object
 * @returns NextResponse
 */
export async function POST(req: NextRequest) {
  let body: Record<string, any>;

  // 1️⃣ Parse JSON safely
  try {
    body = await req.json();
  } catch (err) {
    console.warn("[Analytics][Edge] Invalid JSON received", err);
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // 2️⃣ Enrich event with geo info
  const geo = {
    country: req.headers.get("x-vercel-ip-country") ?? "unknown",
    region: req.headers.get("x-vercel-ip-country-region") ?? "unknown",
    city: req.headers.get("x-vercel-ip-city") ?? "unknown",
  };

  const url = new URL("/api/analytics/store", req.url);

  // 3️⃣ Forward event to internal store
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-internal-analytics": "true",
      },
      body: JSON.stringify({
        ...body,
        geo,
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error(
        `[Analytics][Edge] Store request failed: status=${res.status} body=${text}`,
        { payload: body, geo }
      );
      return NextResponse.json(
        { error: "Store analytics failed" },
        { status: 500 }
      );
    }

    console.info(
      `[Analytics][Edge] Event successfully forwarded`,
      { payload: body, geo }
    );

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[Analytics][Edge] Store request threw an error", {
      error: err,
      payload: body,
      geo,
    });
    return NextResponse.json(
      { error: "Analytics store request failed" },
      { status: 500 }
    );
  }
}
