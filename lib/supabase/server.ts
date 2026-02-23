import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Tworzy klienta Supabase dla środowiska serwerowego (SSR / Server Components).
 *
 * @remarks
 * Nie przechowuj instancji globalnie. Klient powinien powstawać per-request,
 * aby poprawnie obsłużyć kontekst sesji (cookies) i uniknąć wycieków stanu.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        /**
         * Zwraca wszystkie cookies przekazane z bieżącego żądania.
         */
        getAll() {
          return cookieStore.getAll();
        },
        /**
         * Aktualizuje cookies sesyjne Supabase.
         *
         * Wywołanie w Server Component może rzucić wyjątek – w takim przypadku
         * synchronizacja ciasteczek jest ignorowana i powinna być realizowana
         * przez warstwę middleware / proxy odświeżające sesję.
         */
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // The "setAll" method was called from a Server Component.
            // This can be ignored if you have proxy refreshing
            // user sessions.
          }
        },
      },
    },
  );
}
