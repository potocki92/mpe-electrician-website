import { parsePublicEvent, type PublicEvent } from "../core/public-events";

export const MAX_ANALYTICS_EVENTS = 20;
export const MAX_ANALYTICS_BYTES = 16 * 1024;

export class AnalyticsRequestError extends Error {
  constructor(public readonly status: number) { super("Invalid analytics request"); }
}

/** Enforce the actual byte limit even for chunked requests or missing Content-Length. */
export async function readAnalyticsEvents(req: Request): Promise<PublicEvent[]> {
  const type = req.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (type !== "application/json") throw new AnalyticsRequestError(415);
  const encoding = req.headers.get("content-encoding");
  if (encoding && encoding.toLowerCase() !== "identity") throw new AnalyticsRequestError(415);
  const length = req.headers.get("content-length");
  if (length !== null && (!/^\d+$/.test(length) || Number(length) > MAX_ANALYTICS_BYTES)) {
    throw new AnalyticsRequestError(413);
  }
  if (!req.body) throw new AnalyticsRequestError(400);
  const reader = req.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0;
  let raw = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_ANALYTICS_BYTES) {
        void reader.cancel().catch(() => undefined);
        throw new AnalyticsRequestError(413);
      }
      raw += decoder.decode(value, { stream: true });
    }
    raw += decoder.decode();
    const payload: unknown = JSON.parse(raw);
    if (!Array.isArray(payload) || payload.length === 0 || payload.length > MAX_ANALYTICS_EVENTS) throw new AnalyticsRequestError(400);
    const events = payload.map(parsePublicEvent);
    if (events.some(event => event === null)) throw new AnalyticsRequestError(400);
    return events as PublicEvent[];
  } catch (error) {
    if (error instanceof AnalyticsRequestError) throw error;
    throw new AnalyticsRequestError(400);
  } finally { reader.releaseLock(); }
}
