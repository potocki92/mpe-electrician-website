// lib/analytics/analytics.service.ts

import { createAdminClient } from "@/lib/supabase/admin";

export type TrackEventWithGeo = {
  event: string;
  page?: string;
  device?: string;
  sessionId?: string;
  geo?: {
    country?: string;
    region?: string;
    city?: string;
  };
};

/**
 * Persists analytics events in Supabase.
 *
 * This is pure business logic and can be reused by:
 * - Node routes
 * - Edge routes
 * - Background jobs
 * - Cron workers
 */
export const storeAnalyticsEvents = async (
  events: TrackEventWithGeo[],
): Promise<void> => {
  if (!events.length) return;

  const supabase = createAdminClient();

  const { error } = await supabase.from("analytics_events").insert(
    events.map((e) => ({
      event_type: e.event,
      page: e.page ?? null,
      device: e.device ?? null,
      session_id: e.sessionId ?? null,
      country: e.geo?.country ?? "unknown",
      region: e.geo?.region ?? "unknown",
      city: e.geo?.city ?? "unknown",
    })),
  );

  if (error) {
    console.error("[Analytics][Service] Database insert failed", {
      error,
      payload: events,
    });

    throw new Error("Analytics insert failed");
  }

  console.info("[Analytics][Service] Events saved", {
    count: events.length,
  });
};