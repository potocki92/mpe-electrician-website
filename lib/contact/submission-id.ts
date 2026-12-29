const KEY = "mpe-contact-submission-v1";
const TTL = 7 * 24 * 60 * 60 * 1000;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
type KeyStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;

// A retry or a reopened draft must reuse the same id. It is not an analytics id.
export function getSubmissionId(storage: KeyStorage | null, generate = () => crypto.randomUUID(), now = Date.now()): string {
  try {
    const raw = storage?.getItem(KEY);
    if (raw) {
      const value = JSON.parse(raw);
      if (typeof value.id === "string" && UUID.test(value.id) &&
          typeof value.createdAt === "number" && value.createdAt <= now &&
          now - value.createdAt < TTL) return value.id;
    }
  } catch { /* Storage is optional. */ }
  const id = generate();
  try { storage?.setItem(KEY, JSON.stringify({ id, createdAt: now })); } catch {}
  return id;
}
export function clearSubmissionId(storage: KeyStorage | null, id: string) {
  try {
    const raw = storage?.getItem(KEY);
    if (raw && JSON.parse(raw).id === id) storage?.removeItem(KEY);
  } catch {}
}
