import { createClient } from "./client";
import { isAdminOwner } from "@/lib/auth/admin-owner";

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
  if (!isAdminOwner(data.user)) {
    await supabase.auth.signOut({ scope: "local" });
    throw new Error("Access denied");
  }
  return data.user;
};

/**
 * Wylogowuje bieżącego administratora.
 */
export const signOutAdmin = async () => {
  const supabase = createClient();
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
};

/**
 * Zwraca aktualną sesję administratora.
 */
export const getAdminSession = async () => {
  const supabase = createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  return !error && isAdminOwner(user) ? { user } : null;
};

/** Owner-only data access; RLS also enforces authorization. */
export const getLeads = async () => {
  const supabase = createClient();
  const leads: import("@/types/domain").Lead[] = [];
  for (let offset = 0; ; offset += 500) {
    const { data, error } = await supabase.from("leads").select("*")
      .order("created_at", { ascending: false }).order("id").range(offset, offset + 499);
    if (error) throw error;
    leads.push(...(data ?? []));
    if ((data ?? []).length < 500) break;
  }
  const { data: services, error } = await supabase.from("services").select("id,title");
  if (error) return leads;
  const titles = new Map<string,string>((services ?? []).map(row => [row.id, row.title]));
  return leads.map(lead => ({ ...lead, service_names: (lead.service_type ?? []).map(id => titles.get(id) ?? id) }));
};

export const updateLeadStatus = async (id: string, status: string) => {
  const { error } = await createClient().from("leads").update({ status }).eq("id", id)
    .is("deleted_at", null).select("id").single();
  if (error) throw error;
};

export async function setLeadTrashed(id: string, trashed: boolean) {
  const { error } = await createClient().from("leads").update({ deleted_at: trashed ? new Date().toISOString() : null })
    .eq("id", id).select("id").single();
  if (error) throw error;
}

/** Irreversible only after separate UI confirmation and only if already in trash without an attachment. */
export async function deleteLead(id: string) {
  const { error } = await createClient().from("leads").delete()
    .eq("id", id).not("deleted_at", "is", null).is("file_url", null).select("id").single();
  if (error) throw error;
  return true;
}
