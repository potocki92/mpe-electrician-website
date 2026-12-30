/** A failed analytics request must not cause a retry storm. */
export class AnalyticsDeliveryError extends Error {
  constructor(public readonly status: number, public readonly retryAfterMs = 0) {
    super("Analytics delivery failed");
  }
  get permanent(): boolean {
    return this.status >= 400 && this.status < 500 && this.status !== 429 && this.status !== 408;
  }
}
export function analyticsRetryDelay(error: unknown, failures: number): number {
  const wait = error instanceof AnalyticsDeliveryError ? error.retryAfterMs : 0;
  return Math.max(wait, Math.min(60_000, 5000 * 2 ** Math.min(failures - 1, 4)));
}
export function parseRetryAfter(header: string | null, now = Date.now()): number {
  if (!header) return 0;
  const seconds = /^\d+$/.test(header) ? Number(header) * 1000 : Date.parse(header) - now;
  return Number.isFinite(seconds) ? Math.min(86_400_000, Math.max(0, seconds)) : 0;
}
