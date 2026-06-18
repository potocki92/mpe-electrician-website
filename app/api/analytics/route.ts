import { NextRequest, NextResponse } from "next/server";

import { GeoInfo, TrackEventWithGeo } from "@/lib/analytics/core/types";
import { storeAnalyticsEvents } from "@/lib/analytics/server/analytics.server";
import { withApiHandler } from "@/lib/api/api-handler";
import { AnalyticsAPI } from "@/lib/api/types";
import { createAppError } from "@/lib/error/error.utils";

export const runtime = "nodejs";

/** Górny limit zdarzeń w pojedynczym żądaniu — ochrona tabeli przed zalewaniem. */
const MAX_EVENTS_PER_REQUEST = 100;

/**
 * Odczytuje dane geolokalizacyjne z nagłówków Vercel Edge.
 *
 * Geo z żądania jest wiarygodniejsze niż dane z klienta, dlatego nadpisuje
 * fallback `"unknown"` przesłany w payloadzie.
 */
const geoFromRequest = (req: NextRequest): GeoInfo => {
  const decode = (value: string | null): string => {
    if (!value) return "unknown";
    try {
      return decodeURIComponent(value);
    } catch {
      return value;
    }
  };

  return {
    country: decode(req.headers.get("x-vercel-ip-country")),
    region: decode(req.headers.get("x-vercel-ip-country-region")),
    city: decode(req.headers.get("x-vercel-ip-city")),
  };
};

/** Sprawdza, czy element batcha ma minimalny, oczekiwany kształt zdarzenia. */
const isValidEvent = (event: unknown): event is TrackEventWithGeo =>
  typeof event === "object" &&
  event !== null &&
  typeof (event as { event?: unknown }).event === "string";

export const POST = withApiHandler<AnalyticsAPI.Response>(
  async (req: NextRequest) => {
    const events: AnalyticsAPI.Request = await req.json();

    if (!Array.isArray(events)) {
      throw createAppError({
        code: "ANALYTICS_BAD_REQUEST",
        message: "Invalid analytics payload",
      });
    }

    if (events.length > MAX_EVENTS_PER_REQUEST) {
      throw createAppError({
        code: "ANALYTICS_BAD_REQUEST",
        message: `Too many events in a single request (max ${MAX_EVENTS_PER_REQUEST})`,
      });
    }

    const validEvents = events.filter(isValidEvent);

    if (validEvents.length === 0) {
      throw createAppError({
        code: "ANALYTICS_BAD_REQUEST",
        message: "No valid analytics events in payload",
      });
    }

    const geo = geoFromRequest(req);
    const withGeo: TrackEventWithGeo[] = validEvents.map((event) => ({
      ...event,
      geo,
    }));

    await storeAnalyticsEvents(withGeo);

    return NextResponse.json({ success: true }, { status: 200 });
  },
);
