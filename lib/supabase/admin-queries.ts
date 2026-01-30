import { createClient } from "./client";

export const signInAdmin = async (password: string) => {
  const supabase = createClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email: process.env.NEXT_PUBLIC_ADMIN_EMAIL!,
    password,
  });

  if (error) throw error;
  return data.user;
};

export const signOutAdmin = async () => {
  const supabase = createClient();
  await supabase.auth.signOut();
};

export const getAdminSession = async () => {
  const supabase = createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  return session;
};
export const getLeads = async () => {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
};

export const updateLeadStatus = async (id: string, status: string) => {
  const supabase = createClient();
  const { error } = await supabase
    .from("leads")
    .update({ status })
    .eq("id", id)
    .select();

  if (error) throw error;
};

export async function deleteLead(id: string) {
  const supabase = createClient();
  const { error } = await supabase
    .from("leads") // upewnij się, że nazwa tabeli się zgadza
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Błąd podczas usuwania:", error);
    throw error;
  }
  return true;
}
