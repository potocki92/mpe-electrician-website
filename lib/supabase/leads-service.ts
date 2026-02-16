import { createClient } from "@/lib/supabase/client";
import { Lead, LeadInsert } from "@/types/domain";

const BUCKET_NAME = "lead-attachments";

export const leadsService = {
  /**
   * Upload attachment to Supabase Storage
   */
  async uploadAttachment(file: File): Promise<string | null> {
    try {
      const supabase = createClient();
      const fileExt = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `public/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from(BUCKET_NAME)
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from(BUCKET_NAME)
        .getPublicUrl(filePath);

      return data.publicUrl;
    } catch (error) {
      console.error("Upload error:", error);
      return null;
    }
  },
  
  /**
   * Create new lead
   */
  async createLead(leadData: LeadInsert) {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("leads")
      .insert([leadData])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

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
