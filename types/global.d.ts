export {};

declare global {
  interface Window {
    /** Kolejka zdarzeń Google Tag Manager / GA4. */
    dataLayer?: Record<string, unknown>[];
  }
}
