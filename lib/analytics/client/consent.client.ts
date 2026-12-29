"use client";

/**
 * Lekki, niezależny od Reacta magazyn zgody analitycznej (RODO).
 *
 * Stan trzymany jest w `localStorage` oraz w pamięci modułu, dzięki czemu może być
 * odczytany zarówno z kodu reaktowego (przez `ConsentContext`), jak i z czystych
 * funkcji jak `trackEvent`. Zmiany emitują zdarzenie `CONSENT_EVENT`, na które
 * mogą reagować komponenty UI.
 */

export type ConsentStatus = "granted" | "denied" | "unknown";

let memoryConsent: ConsentStatus = "unknown";
let useMemory = false;
const STORAGE_KEY = "analyticsConsent";
export const CONSENT_EVENT = "analytics-consent-change";

/**
 * Zwraca aktualny status zgody.
 *
 * @returns `"granted"` / `"denied"` / `"unknown"` (gdy użytkownik jeszcze nie wybrał).
 */
export const getConsent = (): ConsentStatus => {
  if (typeof window === "undefined") return "unknown";

  if (useMemory) return memoryConsent;
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : "unknown";
  } catch {
    return memoryConsent;
  }
};

/** Czy użytkownik wyraził zgodę na analitykę. */
export const hasAnalyticsConsent = (): boolean => getConsent() === "granted";

/**
 * Subskrybuje zmiany zgody (ta sama karta przez `CONSENT_EVENT`, inne karty przez
 * zdarzenie `storage`). Przeznaczone do użycia z `useSyncExternalStore`.
 *
 * @param callback - Wywoływany przy każdej zmianie statusu.
 * @returns Funkcja anulująca subskrypcję.
 */
export const subscribeConsent = (callback: () => void): (() => void) => {
  if (typeof window === "undefined") return () => {};

  window.addEventListener(CONSENT_EVENT, callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener(CONSENT_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
};

/** Snapshot dla SSR — przed hydracją zgoda jest nieznana. */
export const getServerConsentSnapshot = (): ConsentStatus => "unknown";

/**
 * Zapisuje decyzję użytkownika i powiadamia subskrybentów.
 *
 * @param status - `"granted"` lub `"denied"`.
 */
export const setConsent = (status: Exclude<ConsentStatus, "unknown">): void => {
  if (typeof window === "undefined") return;

  memoryConsent = status;
  try {
    window.localStorage.setItem(STORAGE_KEY, status);
    useMemory = false;
  } catch {
    useMemory = true;
  }

  window.dispatchEvent(new CustomEvent<ConsentStatus>(CONSENT_EVENT, { detail: status }));
};
