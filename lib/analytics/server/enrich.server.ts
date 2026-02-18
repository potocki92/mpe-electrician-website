import { TrackEventPayload, TrackEventWithGeo } from "../core/types";
import { getDeviceType } from "../utils"; 

export const enrichServerEvent = (
  payload: Omit<TrackEventPayload, "device">,
  options?: { sessionId?: string; userAgent?: string }
): TrackEventWithGeo => {
  return {
    ...payload,
    sessionId: options?.sessionId ?? (payload as any).sessionId,
    device: getDeviceType(options?.userAgent),
    geo: {
      country: "unknown",
      region: "unknown",
      city: "unknown",
    },
    timestamp: new Date().toISOString(),
  } as TrackEventWithGeo;
};