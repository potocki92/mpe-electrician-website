import { createClient } from "@/lib/supabase/client";
import { Lead } from "@/types/domain";

/**
 * Serwis odczytowy dla zasobu leadów.
 */
export const leadsService = {
  /**
   * Pobiera pełny rekord leada na podstawie identyfikatora.
   *
   * @param id - Identyfikator rekordu w tabeli `leads`.
   * @returns Lead lub `null`, gdy rekord nie istnieje albo wystąpił błąd zapytania.
   */
  async getLeadById(id: string): Promise<Lead | null> {
    const supabase = createClient();

    const { data, error } = await supabase
      .from("leads")
      .select("*")
      .eq("id", id)
      .single<Lead>();

    if (error) {
      console.error("Get lead error:", error);
      return null;
    }

    return data;
  },
};
