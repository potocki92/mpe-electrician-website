import { createAdminClient } from "@/lib/supabase/admin";
import { LeadInsert } from "@/types/domain";

const BUCKET_NAME = "lead-attachments";

export const leadsServiceAdmin = {
  async uploadAttachment(file: File): Promise<string | null> {
    const supabase = createAdminClient();
    const fileExt = file.name.split(".").pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
    const filePath = `public/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(filePath, file);

    if (uploadError) return null;
    const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(filePath);
    return data.publicUrl;
  },

  async hasLeadBySessionId(sessionId: string): Promise<boolean> {
    const supabase = createAdminClient();

    const { count, error } = await supabase
    .from("leads")
    .select("id", { count: "exact", head: true})
    .eq("session_id", sessionId)

    if (error) throw error

    return (count ?? 0) > 0;
  },
  
  async createLead(leadData: LeadInsert) {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("leads")
      .insert([leadData])
      .select()
      .single();
    if (error) throw error;
    return data;
  },
};
