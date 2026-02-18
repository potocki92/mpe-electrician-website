import { enrichEventsWithGeo } from "../core/enrich";
import { registerSender } from "../core/queue";
import { TrackEventPayload } from "../core/types";

import { storeAnalyticsBackend } from "./store.server";

/**
 * Registers server-side batch sender
 */
registerSender(async (events: TrackEventPayload[]) => {
  const geo = {
    country: "unknown",
    region: "unknown",
    city: "unknown",
  };

  const enriched = enrichEventsWithGeo(events, geo);

  await storeAnalyticsBackend(enriched);
});