import { createAdminClient } from "@/lib/supabase/admin";

import { TrackEventWithGeo } from "../core/types";

/**
 * Persists analytics events in Supabase
 */
export const storeAnalyticsEvents = async (
  events: TrackEventWithGeo[]
): Promise<void> => {
  if (!events.length) return;

  const supabase = createAdminClient();

  const { error } = await supabase.from("analytics_events").insert(
    events.map((e) => ({
      event_type: e.event,
      page: e.page ?? null,
      device: e.device ?? null,
      session_id: e.sessionId ?? null,
      country: e.geo.country,
      region: e.geo.region,
      city: e.geo.city,
      timestamp: e.timestamp,
    }))
  );

  if (error) {
    throw error;
  }
};