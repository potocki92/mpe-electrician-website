import { enrichEventsWithGeo } from "../core/enrich";
import { registerSender } from "../core/queue";
import { TrackEventPayload } from "../core/types";

import { storeAnalyticsBackend } from "./store.server";

/**
 * Rejestruje serwerową implementację sendera używaną przez kolejkę `core`.
 *
 * Sender wzbogaca paczkę zdarzeń o domyślne dane geo i przekazuje ją do
 * warstwy bezpiecznego zapisu backendowego.
 */
registerSender(async (events: TrackEventPayload[]): Promise<void> => {
  const geo = {
    country: "unknown",
    region: "unknown",
    city: "unknown",
  };

  const enriched = enrichEventsWithGeo(events, geo);

  await storeAnalyticsBackend(enriched);
});
