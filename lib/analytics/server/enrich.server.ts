import { TrackEventPayload, TrackEventWithGeo } from "../core/types";
import { getDeviceType } from "../utils";



interface EnrichOptions {
  sessionId?: string;
  userAgent?: string;
}

export const enrichServerEvent = (
  payload: Omit<TrackEventPayload, "device">,
  options?: EnrichOptions
): TrackEventWithGeo => {
  return {
    ...payload,
    sessionId: options?.sessionId,
    device: getDeviceType(options?.userAgent),
    geo: {
      country: "unknown",
      region: "unknown",
      city: "unknown",
    },
    timestamp: new Date().toISOString(),
  };
};