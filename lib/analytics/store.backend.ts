import { TrackEventWithGeo } from "@/lib/analytics";
import { storeAnalyticsEvents } from "@/lib/analytics/analytics.service";

/**
 * Backendowy helper do zapisywania eventów analitycznych w Supabase
 * - bez fetch
 * - dla Node.js / API backend
 */
export const storeAnalyticsBackend = async (
  events: TrackEventWithGeo[]
): Promise<{ success: true } | { success: false; error: string }> => {
  try {
    await storeAnalyticsEvents(events);
    return { success: true };
  } catch (err: any) {
    console.error("[Analytics][Backend] storeAnalyticsBackend failed", err);
    return { success: false, error: err?.message || "Unknown error" };
  }
};