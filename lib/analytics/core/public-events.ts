/** Public routes and collection contract: never persist URL queries, admin paths, or form values. */
export const PUBLIC_EVENT_TYPES = ["phone_click", "whatsapp_click", "form_started", "form_details", "form_contact", "form_completed", "page_view", "cta_click", "drawer_open", "form_submit", "contact_form_success"] as const;
export type PublicEventType = typeof PUBLIC_EVENT_TYPES[number];
export const PUBLIC_PAGES = ["/", "/polityka-prywatnosci"] as const;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function publicPage(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const path = value === "/" ? value : value.replace(/\/$/, "");
  return (PUBLIC_PAGES as readonly string[]).includes(path) ? path : null;
}

export interface PublicEvent {
  event: PublicEventType;
  page: string;
  sessionId: string;
  eventId?: string;
  flowId?: string;
  device: "mobile" | "desktop";
}

/** Only accept analytics fields, not arbitrary event names, identity, or supplied geo. */
export function parsePublicEvent(input: unknown): PublicEvent | null {
  if (!input || typeof input !== "object") return null;
  const row = input as Record<string, unknown>;
  if (typeof row.event !== "string" || !(PUBLIC_EVENT_TYPES as readonly string[]).includes(row.event)) return null;
  const page = publicPage(row.page);
  if (!page || typeof row.sessionId !== "string" || !UUID.test(row.sessionId)) return null;
  if (row.eventId !== undefined && (typeof row.eventId !== "string" || !UUID.test(row.eventId))) return null;
  if (row.device !== "mobile" && row.device !== "desktop") return null;
  const flow = ["form_started","form_details","form_contact","form_completed"].includes(row.event);
  if (flow && (typeof row.flowId !== "string" || !UUID.test(row.flowId))) return null;
  return { ...(flow ? {flowId:row.flowId as string} : {}), event: row.event as PublicEventType, page, sessionId: row.sessionId, eventId: row.eventId as string | undefined, device: row.device };
}
