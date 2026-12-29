import { NextRequest, NextResponse } from "next/server";
import { parsePublicEvent } from "@/lib/analytics/core/public-events";
import { storePublicAnalyticsEvents } from "@/lib/analytics/server/analytics.server";
import { withApiHandler } from "@/lib/api/api-handler";

export const runtime = "nodejs";
const MAX_EVENTS = 100;
const MAX_BYTES = 64 * 1024;
const invalid = (status = 400) => NextResponse.json({ success: false, error: "Invalid analytics payload" }, { status });

export const POST = withApiHandler<null>(async (req: NextRequest) => {
  // Same-site browser requests only; this is still a public endpoint, not authentication.
  const source = req.headers.get("sec-fetch-site");
  const origin = req.headers.get("origin");
  if (source === "cross-site" || (origin && origin !== req.nextUrl.origin)) return invalid(403);
  if (!req.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return invalid(415);
  if (Number(req.headers.get("content-length")) > MAX_BYTES) return invalid(413);
  let payload: unknown;
  try {
    const raw = await req.text();
    if (new TextEncoder().encode(raw).length > MAX_BYTES) return invalid(413);
    payload = JSON.parse(raw);
  } catch { return invalid(); }
  if (!Array.isArray(payload) || payload.length === 0 || payload.length > MAX_EVENTS) return invalid();
  const events = payload.map(parsePublicEvent).filter((event): event is NonNullable<typeof event> => event !== null);
  if (!events.length) return invalid();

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
  return NextResponse.json({ success: true });
});
