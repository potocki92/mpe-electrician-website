import { createClient } from "@/lib/supabase/client";

/**
 * Pobiera wszystkie usługi dla panelu admina (włącznie z nieaktywnymi)
 */
export const getAdminServices = async () => {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("services")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) throw error;
  return data;
};

export const getServices = async () => {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("services")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: true });

  if (error) throw error;
  return data;
};
/**
 * Dodaje nową usługę
 */
export const createService = async (service: {
  title: string;
  description: string;
  price_display: string;
}) => {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("services")
    .insert([
      {
        title: service.title,
        description: service.description,
        price_display: service.price_display,
        is_active: true,
      },
    ])
    .select()
    .single();

  if (error) throw error;
  return data;
};

/**
 * Aktualizuje istniejącą usługę
 */
export const updateService = async (
  id: string,
  updates: Partial<{
    title: string;
    description: string;
    price_display: string;
    is_active: boolean;
  }>,
) => {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("services")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

/**
 * Trwale usuwa usługę z bazy danych
 */
export const deleteService = async (id: string) => {
  const supabase = createClient();
  const { error } = await supabase.from("services").delete().eq("id", id);

  if (error) throw error;
};

/**
 * Szybkie przełączanie widoczności usługi na stronie głównej
 */
export const toggleServiceStatus = async (
  id: string,
  currentStatus: boolean,
) => {
  const supabase = createClient();
  const { error } = await supabase
    .from("services")
    .update({ is_active: !currentStatus })
    .eq("id", id);

  if (error) throw error;
};
