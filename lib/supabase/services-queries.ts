import { createClient } from "@/lib/supabase/client";
import { Service } from "@/types/types";

/**
 * Pobiera wszystkie usługi dla panelu administracyjnego (również nieaktywne).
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

/**
 * Pobiera listę usług aktywnych, widocznych publicznie.
 */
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
 * Dodaje nową usługę i ustawia ją jako aktywną.
 *
 * @param serviceData - Dane usługi bez pól zarządzanych przez DB.
 */
export const createService = async (
  serviceData: Omit<Service, "id" | "is_active">,
) => {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("services")
    .insert([
      {
        ...serviceData,
        is_active: true,
      },
    ])
    .select()
    .single();

  if (error) throw error;
  return data;
};

/**
 * Aktualizuje istniejącą usługę.
 *
 * @param id - Id usługi.
 * @param updates - Częściowe zmiany rekordu.
 */
export const updateService = async (id: string, updates: Partial<Service>) => {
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
 * Trwale usuwa usługę z bazy.
 *
 * @param id - Id usługi do usunięcia.
 */
export const deleteService = async (id: string) => {
  const supabase = createClient();
  const { error } = await supabase.from("services").delete().eq("id", id);

  if (error) throw error;
};

/**
 * Przełącza status aktywności usługi na przeciwny.
 *
 * @param id - Id usługi.
 * @param currentStatus - Aktualny status `is_active`.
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
