import { TrackEventPayload } from "../core/types";
import { enrichEventsWithGeo } from "../core/enrich";
import { storeAnalyticsBackend } from "./store.backend";
import { registerSender } from "../core/queue";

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