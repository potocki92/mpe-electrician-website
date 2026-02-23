"use client";

const ANALYTICS_SESSION_ID_KEY = "analyticsSessionId";
const TRACKED_PAGE_VIEWS_KEY = "trackedPageViews";

/**
 * Pobiera listę stron, dla których page view został już zapisany w bieżącej sesji.
 *
 * @returns Tablica unikalnych identyfikatorów stron.
 */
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

/**
 * Zwraca identyfikator bieżącej sesji analitycznej.
 *
 * Jeśli identyfikator nie istnieje, tworzy nowy i zapisuje go w sessionStorage.
 */
export const getSessionId = (): string => {
  let sessionId = sessionStorage.getItem(ANALYTICS_SESSION_ID_KEY);
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    sessionStorage.setItem(ANALYTICS_SESSION_ID_KEY, sessionId);
  }

  return sessionId;
};

/**
 * Określa, czy page view dla podanej strony powinien zostać wysłany w tej sesji.
 *
 * @param page - Identyfikator strony (np. ścieżka routingu).
 * @returns `true`, jeśli strona nie była jeszcze trackowana w tej sesji.
 */
export const shouldTrackPageViewInSession = (page: string): boolean => {
  const trackedPages = getTrackedPages();

  if (trackedPages.includes(page)) return false;

  sessionStorage.setItem(TRACKED_PAGE_VIEWS_KEY, JSON.stringify([...trackedPages, page]));

  return true;
};
