import { createClient } from "@supabase/supabase-js";

/**
 * Tworzy administracyjnego klienta Supabase z kluczem `service_role`.
 *
 * @throws {Error} Gdy brakuje wymaganych zmiennych środowiskowych.
 *
 * @remarks
 * Klient ma podwyższone uprawnienia (omija RLS), dlatego może być używany
 * wyłącznie po stronie backendu.
 */
export function createAdminClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseServiceRoleKey) {
    throw new Error("Missing Supabase Admin Environment Variables");
  }

  return createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: {
      // Na serwerze nie przechowujemy sesji użytkownika w pamięci klienta.
      persistSession: false,
    },
  });
}
