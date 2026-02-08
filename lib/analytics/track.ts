import { getSessionId } from "./session";

type AnalyticsEvent =
  | "page_view"
  | "cta_click"
  | "drawer_open"
  | "form_submit";

interface TrackEventPayload {
  event: AnalyticsEvent;
  page?: string;
  device?: "mobile" | "desktop";
}

export const trackEvent = async ({
  event,
  page,
  device,
}: TrackEventPayload) => {
  try {
    await fetch("/api/analytics/edge", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event,
        page,
        device,
        sessionId: getSessionId(),
      }),
    });
  } catch {
    // analytics nie może psuć UX
  }
};