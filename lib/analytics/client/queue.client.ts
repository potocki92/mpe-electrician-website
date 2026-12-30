"use client";

import { AnalyticsDeliveryError, analyticsRetryDelay } from "../core/delivery-error";
import { enrichEventsWithGeo } from "../core/enrich";
import { sendBatch } from "../core/sender";
import type { GeoInfo, TrackEventPayload } from "../core/types";
import { AnalyticsAPI } from "@/lib/api/types";
import { hasAnalyticsConsent, subscribeConsent } from "./consent.client";
import { clearAnalyticsSession } from "./session.client";

const queue: TrackEventPayload[] = [];
const MAX_BATCH = 10;
const MAX_QUEUE = 500;
const UNKNOWN_GEO: GeoInfo = { country: "unknown", region: "unknown", city: "unknown" };
let processing = false;
let generation = 0;
let retryAt = 0;
let failures = 0;

/** Re-check consent for every flush and retry, not only when the event is captured. */
export function enqueueEvent(payload: TrackEventPayload): boolean {
  if (!hasAnalyticsConsent() || queue.length >= MAX_QUEUE) return false;
  queue.push(payload);
  void processQueue();
  return true;
}

async function processQueue() {
  if (processing || !hasAnalyticsConsent() || Date.now() < retryAt) return;
  processing = true;
  const current = generation;
  const allowed = () => current === generation && hasAnalyticsConsent();
  try {
    while (queue.length && allowed()) {
      const batch = queue.splice(0, MAX_BATCH);
      try {
        await sendBatch(batch, UNKNOWN_GEO, 1, allowed);
        if (allowed()) { failures = 0; retryAt = 0; }
      } catch (error) {
        if (!allowed()) break;
        if (error instanceof AnalyticsDeliveryError && error.permanent) continue;
        queue.unshift(...batch);
        queue.splice(MAX_QUEUE);
        failures++;
        retryAt = Date.now() + analyticsRetryDelay(error, failures);
        break;
      }
    }
  } finally { processing = false; }
}

function flushWithBeacon() {
  if (Date.now() < retryAt || !hasAnalyticsConsent() || typeof navigator === "undefined" || !navigator.sendBeacon) return;
  // Bounded batches; beacon has its own browser quota. Keep unaccepted items in memory.
  for (let sent = 0; sent < 3 && queue.length > 0; sent++) {
    const batch = queue.slice(0, MAX_BATCH);
    const blob = new Blob([JSON.stringify(enrichEventsWithGeo(batch, UNKNOWN_GEO))], { type: "application/json" });
    if (!navigator.sendBeacon(AnalyticsAPI.endpoint, blob)) break;
    queue.splice(0, batch.length);
  }
}

if (typeof window !== "undefined") {
  subscribeConsent(() => {
    if (!hasAnalyticsConsent()) {
      generation++;
      retryAt = 0;
      failures = 0;
      queue.length = 0;
      clearAnalyticsSession();
    }
  });
  setInterval(() => { if (queue.length) void processQueue(); }, 2000);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flushWithBeacon(); });
  window.addEventListener("pagehide", flushWithBeacon);
}
