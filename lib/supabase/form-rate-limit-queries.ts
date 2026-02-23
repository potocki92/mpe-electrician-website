import { createAdminClient } from "./admin";

const RATE_LIMIT_MS = 5 * 60 * 1000;

/**
 * Sprawdza i aktualizuje limit wysyłki formularza dla podanej sesji.
 *
 * @param sessionId - Identyfikator sesji klienta (np. fingerprint/IP hash).
 * @returns Obiekt z informacją, czy żądanie jest dozwolone.
 *          Gdy limit nie wygasł zwraca dodatkowo `retryAfter` (w sekundach).
 */
export const checkFormRateLimit = async (sessionId: string) => {
  if (sessionId === "::1" || sessionId === "127.0.0.1") {
    return { allowed: true };
  }

  const supabase = createAdminClient();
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
    const diff = now.getTime() - new Date(data.last_submit).getTime();

    if (diff < RATE_LIMIT_MS) {
      return {
        allowed: false,
        retryAfter: Math.ceil((RATE_LIMIT_MS - diff) / 1000),
      };
    }
  }

  await supabase.from("form_rate_limit").upsert({
    session_id: sessionId,
    last_submit: now,
  });

  return { allowed: true };
};
