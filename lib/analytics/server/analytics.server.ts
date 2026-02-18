import { createAdminClient } from "@/lib/supabase/admin";

import { TrackEventWithGeo } from "../core/types";

/**
 * Persists analytics events in Supabase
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
      device: "device" in e ? (e.device ?? null) : null,
      session_id: "sessionId" in e ? (e.sessionId ?? null) : null,
      country: e.geo?.country,
      region: e.geo?.region,
      city: e.geo?.city,
      timestamp: "timestamp" in e ? (e.timestamp ?? null) : null,
    })),
  );

  if (error) {
    throw error;
  }
};
