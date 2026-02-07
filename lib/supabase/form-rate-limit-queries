// src/lib/rate-limit/form-rate-limit-queries.ts
import { createClient } from "./client"
const RATE_LIMIT_MS = 5 * 60 * 1000; // 5 minut

export const checkFormRateLimit = async (sessionId: string) => {
  const supabase = createClient();
  const now = new Date();

  const { data, error } = await supabase
    .from("form_rate_limit")
    .select("last_submit")
    .eq("session_id", sessionId)
    .single();

  if (error && error.code !== "PGRST116") {
    throw error;
  }

  if (data?.last_submit) {
    const diff =
      now.getTime() - new Date(data.last_submit).getTime();

    if (diff < RATE_LIMIT_MS) {
      return {
        allowed: false,
        retryAfter: Math.ceil(
          (RATE_LIMIT_MS - diff) / 1000
        ),
      };
    }
  }

  await supabase.from("form_rate_limit").upsert({
    session_id: sessionId,
    last_submit: now,
  });

  return { allowed: true };
};