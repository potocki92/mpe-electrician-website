import { createBrowserClient } from "@supabase/ssr";

/**
 * Tworzy klienta Supabase dla środowiska przeglądarki.
 *
 * Klient wykorzystuje publiczne zmienne środowiskowe (`NEXT_PUBLIC_*`) i powinien
 * być używany wyłącznie do operacji dozwolonych dla użytkownika końcowego
 * (RLS/polityki anonimowe/autoryzowane).
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
