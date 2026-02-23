"use client";

const ANALYTICS_SESSION_ID_KEY = "analyticsSessionId";
const TRACKED_PAGE_VIEWS_KEY = "trackedPageViews";

const getTrackedPages = (): string[] => {
  const raw = sessionStorage.getItem(TRACKED_PAGE_VIEWS_KEY);

  if (!raw) return [];

  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
};

export const getSessionId = (): string => {
  let sessionId = sessionStorage.getItem(ANALYTICS_SESSION_ID_KEY);
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    sessionStorage.setItem(ANALYTICS_SESSION_ID_KEY, sessionId);
  }

  return sessionId;
};

export const shouldTrackPageViewInSession = (page: string): boolean => {
  const trackedPages = getTrackedPages();

  if (trackedPages.includes(page)) return false;

  sessionStorage.setItem(TRACKED_PAGE_VIEWS_KEY, JSON.stringify([...trackedPages, page]));

  return true;
};
