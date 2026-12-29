"use client";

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

/** Re-check consent for every flush and retry, not only when the event is captured. */
export function enqueueEvent(payload: TrackEventPayload): boolean {
  if (!hasAnalyticsConsent() || queue.length >= MAX_QUEUE) return false;
  queue.push(payload);
  void processQueue();
  return true;
}

async function processQueue() {
  if (processing || !hasAnalyticsConsent()) return;
  processing = true;
  const current = generation;
  const allowed = () => current === generation && hasAnalyticsConsent();
  try {
    while (queue.length && allowed()) {
      const batch = queue.splice(0, MAX_BATCH);
      try { await sendBatch(batch, UNKNOWN_GEO, 1, allowed); }
      catch { if (allowed()) queue.unshift(...batch); break; }
    }
  } finally { processing = false; }
}

function flushWithBeacon() {
  if (!hasAnalyticsConsent() || typeof navigator === "undefined" || !navigator.sendBeacon) return;
  // Bounded batches; beacon has its own browser quota. Keep unaccepted items in memory.
  while (queue.length) {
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
      queue.length = 0;
      clearAnalyticsSession();
    }
  });
  setInterval(() => { if (queue.length) void processQueue(); }, 2000);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flushWithBeacon(); });
  window.addEventListener("pagehide", flushWithBeacon);
}
