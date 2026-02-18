// modules/analytics/analytics.usecase.ts
import { trackServerEvent } from "@/lib/analytics/server/tracking.server";
import { createAppError } from "@/lib/error/error.utils";

export async function trackAnalyticsUseCase(events: any[], sessionId: string) {
  try {
    await trackServerEvent("BULK_EVENTS", { sessionId, events });
    return { tracked: true };
  } catch (err: any) {
    throw createAppError("ANALYTICS_ERROR", { message: err?.message, meta: { events, sessionId } });
  }
}