import { createClient } from "@/lib/supabase/client";
import { Lead } from "@/types/domain";

export const leadsService = {

  /**
   * Fetch full lead by ID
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
