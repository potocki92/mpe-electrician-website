import { createClient } from "@/lib/supabase/client";
import { Lead } from "@/types/types";

const BUCKET_NAME = "lead-attachments";

export const leadsService = {
  /**
   * Przesyła plik (PDF lub Obraz) do Supabase Storage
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
   * Tworzy nowy rekord leada w bazie
   */
  async createLead(leadData: Lead) {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("leads")
      .insert([leadData])
      .select()
      .single();

    if (error) throw error;
    return data;
  },
};
