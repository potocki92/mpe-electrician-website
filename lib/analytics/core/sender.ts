import { enrichEventsWithGeo } from "./enrich";
import type { GeoInfo, TrackEventPayload, TrackEventWithGeo } from "./types";

let senderFn: ((events: TrackEventWithGeo[]) => Promise<void>) | null = null;

export const registerSender = (fn: (events: TrackEventWithGeo[]) => Promise<void>): void => {
  senderFn = fn;
};

/** One attempt. The queue handles all retries and respects Retry-After. */
export async function sendBatch(
  events: TrackEventPayload[], geo: GeoInfo, _attempt = 1, shouldSend: () => boolean = () => true,
): Promise<void> {
  if (!events.length || !shouldSend()) return;
  if (!senderFn) throw new Error("Analytics sender not initialized");
  await senderFn(enrichEventsWithGeo(events, geo));
}
