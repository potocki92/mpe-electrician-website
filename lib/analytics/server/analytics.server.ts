import { createAdminClient } from "@/lib/supabase/admin";

import { TrackEventWithGeo } from "../core/types";

/**
 * Zapisuje wzbogacone zdarzenia analityczne w tabeli `analytics_events`.
 *
 * @param events - Tablica zdarzeń gotowych do utrwalenia.
 * @returns Promise kończący się po wykonaniu inserta.
 * @throws Błąd zwrócony przez klienta Supabase, gdy insert się nie powiedzie.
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
    })),
  );

  if (error) {
    throw error;
  }
};
