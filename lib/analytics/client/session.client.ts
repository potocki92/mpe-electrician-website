"use client";

const SESSION_KEY = "analyticsSessionId";
const SESSION_IDLE = 30 * 60 * 1000;
const LAST_ACTIVITY = "analyticsLastActivity";
let memoryId: string | null = null;
let memoryActivity = 0;

/** 30 minutes of inactivity starts a new session. Storage-blocked tabs use memory. */
export const getSessionId = (): string => {
  const now = Date.now();
  try {
    let id = sessionStorage.getItem(SESSION_KEY);
    const last = Number(sessionStorage.getItem(LAST_ACTIVITY));
    if (!id || !last || now - last >= SESSION_IDLE) id = crypto.randomUUID();
    sessionStorage.setItem(SESSION_KEY, id);
    sessionStorage.setItem(LAST_ACTIVITY, String(now));
    return id;
  } catch {
    if (!memoryId || now - memoryActivity >= SESSION_IDLE) memoryId = crypto.randomUUID();
    memoryActivity = now;
    return memoryId;
  }
};

export function clearAnalyticsSession() {
  memoryId = null;
  memoryActivity = 0;
  try {
    sessionStorage.removeItem("mpeContactFlow");
    sessionStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(LAST_ACTIVITY);
    sessionStorage.removeItem("trackedPageViews");
  } catch { /* No accessible storage. */ }
}
