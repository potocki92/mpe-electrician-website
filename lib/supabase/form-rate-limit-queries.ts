import { createAdminClient } from "./admin";
const RATE_LIMIT_MS = 60 * 1000;

export const checkFormRateLimit = async (sessionId: string) => {
  const { data, error } = await createAdminClient().from("form_rate_limit")
    .select("last_submit").eq("session_id", sessionId).maybeSingle();
  if (error) throw error;
  const elapsed = data?.last_submit ? Date.now() - new Date(data.last_submit).getTime() : Infinity;
  return elapsed >= RATE_LIMIT_MS
    ? { allowed: true }
    : { allowed: false, retryAfter: Math.max(1, Math.ceil((RATE_LIMIT_MS - elapsed) / 1000)) };
};

export const markFormRateLimit = async (sessionId: string) => {
  const { error } = await createAdminClient().from("form_rate_limit")
    .upsert({ session_id: sessionId, last_submit: new Date().toISOString() });
  if (error) throw error;
};
