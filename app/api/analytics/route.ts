import { NextRequest, NextResponse } from "next/server";

import { storePublicAnalyticsEvents } from "@/lib/analytics/server/analytics.server";
import { reserveAnalyticsBudget } from "@/lib/analytics/server/rate-limit";
import { AnalyticsRequestError, readAnalyticsEvents } from "@/lib/analytics/server/request";

export const runtime = "nodejs";

const respond = (status: number, error?: string, retryAfter?: number) => NextResponse.json(
  error ? { success: false, error } : { success: true },
  { status, headers: { "Cache-Control": "no-store", ...(retryAfter === undefined ? {} : { "Retry-After": String(retryAfter) }) } },
);

export async function POST(req: NextRequest) {
  // Browser same-origin check is supplemental, not authentication.
  const source = req.headers.get("sec-fetch-site");
  const origin = req.headers.get("origin");
  if (source === "cross-site" || (origin && origin !== req.nextUrl.origin)) return respond(403, "Invalid analytics request");

  try {
    const events = await readAnalyticsEvents(req);
    const retryAfter = await reserveAnalyticsBudget(req.headers, events.length);
    if (retryAfter > 0) return respond(429, "Too many analytics events", retryAfter);

    const geoValue = (header: string) => {
      const value = req.headers.get(header);
      if (!value) return "unknown";
      try { return decodeURIComponent(value).slice(0, 100); } catch { return value.slice(0, 100); }
    };
    await storePublicAnalyticsEvents(events, {
      country: geoValue("x-vercel-ip-country"),
      region: geoValue("x-vercel-ip-country-region"),
      city: geoValue("x-vercel-ip-city"),
    });
    return respond(200);
  } catch (error) {
    if (error instanceof AnalyticsRequestError) return respond(error.status, "Invalid analytics request");
    // Fail closed on DB/limiter errors. Analytics is optional and never affects contact submissions.
    console.warn("Analytics storage or rate limiter unavailable");
    return respond(503, "Analytics temporarily unavailable", 30);
  }
}
