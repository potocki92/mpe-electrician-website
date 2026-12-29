import { createClient } from "./client";

/**
 * Loguje administratora z użyciem hasła i stałego adresu e-mail z ENV.
 *
 * @param password - Hasło administratora.
 * @returns Obiekt użytkownika po udanym logowaniu.
 */
export const signInAdmin = async (password: string) => {
  const supabase = createClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email: process.env.NEXT_PUBLIC_ADMIN_EMAIL!,
    password,
  });

  if (error) throw error;
  return data.user;
};

/**
 * Wylogowuje bieżącego administratora.
 */
export const signOutAdmin = async () => {
  const supabase = createClient();
  await supabase.auth.signOut();
};

/**
 * Zwraca aktualną sesję administratora.
 */
export const getAdminSession = async () => {
  const supabase = createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  return session;
};

/**
 * Pobiera listę leadów posortowaną malejąco po dacie utworzenia.
 */
export const getLeads = async () => {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  // Database stores UUIDs; resolve titles only for display without changing stored IDs.
  const { data: services, error: serviceError } = await supabase.from("services").select("id,title");
  if (serviceError) return data;
  const titles = new Map<string, string>((services ?? []).map(row => [row.id, row.title]));
  return (data ?? []).map(lead => ({
    ...lead,
    service_names: (lead.service_type ?? []).map((id: string) => titles.get(id) ?? id),
  }));
};

/**
 * Aktualizuje status pojedynczego leada.
 *
 * @param id - Identyfikator leada.
 * @param status - Nowa wartość statusu.
 */
export const updateLeadStatus = async (id: string, status: string) => {
  const supabase = createClient();
  const { error } = await supabase
    .from("leads")
    .update({ status })
    .eq("id", id)
    .select();

  if (error) throw error;
};

/**
 * Usuwa leada z tabeli `leads`.
 *
 * @param id - Identyfikator rekordu do usunięcia.
 * @returns `true` po skutecznym usunięciu.
 */
export async function deleteLead(id: string) {
  const supabase = createClient();
  const { error } = await supabase.from("leads").delete().eq("id", id);

  if (error) {
    console.error("Błąd podczas usuwania:", error);
    throw error;
  }

  return true;
}
