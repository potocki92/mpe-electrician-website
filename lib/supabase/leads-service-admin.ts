import { createAdminClient } from "@/lib/supabase/admin";
import { LeadInsert } from "@/types/domain";

const BUCKET_NAME = "lead-attachments";

/**
 * Zestaw operacji administracyjnych dla leadów i ich załączników.
 */
export const leadsServiceAdmin = {
  /**
   * Wysyła załącznik do storage Supabase i zwraca jego publiczny URL.
   *
   * @param file - Plik przesłany przez użytkownika.
   * @returns Publiczny URL pliku lub `null`, jeśli upload się nie powiedzie.
   */
  async uploadAttachment(file: File): Promise<string | null> {
    const supabase = createAdminClient();

    // Whitelist rozszerzeń — bierzemy je z typu MIME, nie z nazwy pliku
    // (nazwa pochodzi od użytkownika i może być spreparowana).
    const EXT_BY_MIME: Record<string, string> = {
      "application/pdf": "pdf",
      "image/jpeg": "jpg",
      "image/png": "png",
      "image/webp": "webp",
    };
    const fileExt = EXT_BY_MIME[file.type] ?? "bin";

    // crypto.randomUUID() gwarantuje unikalność nazwy (brak kolizji/nadpisań).
    const fileName = `${Date.now()}-${crypto.randomUUID()}.${fileExt}`;
    const filePath = `public/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(filePath, file, { contentType: file.type, upsert: false });

    if (uploadError) throw uploadError;

    const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(filePath);
    return data.publicUrl;
  },

  async getLeadId(id: string): Promise<string | null> {
    const { data, error } = await createAdminClient().from("leads").select("id").eq("id", id).maybeSingle();
    if (error) throw error;
    return data?.id ?? null;
  },
  async resolveServiceNames(ids: string[]): Promise<string[] | null> {
    if (!ids.length) return [];
    const unique = [...new Set(ids)];
    const { data, error } = await createAdminClient().from("services").select("id,title").in("id", unique).eq("is_active", true);
    if (error) throw error;
    const names = new Map((data ?? []).map(row => [row.id, row.title]));
    if (names.size !== unique.length) return null;
    return unique.map(id => names.get(id)!);
  },
  async removeAttachment(url: string | null): Promise<void> {
    if (!url) return;
    const path = new URL(url).pathname.split("/lead-attachments/")[1];
    if (path && path.startsWith("public/")) {
      await createAdminClient().storage.from(BUCKET_NAME).remove([decodeURIComponent(path)]);
    }
  },

  /**
   * Sprawdza, czy istnieje lead powiązany z danym `session_id`.
   *
   * @param sessionId - Identyfikator sesji klienta.
   * @returns `true`, gdy rekord istnieje; w przeciwnym razie `false`.
   */
  async hasLeadBySessionId(sessionId: string): Promise<boolean> {
    const supabase = createAdminClient();

    const { count, error } = await supabase
      .from("leads")
      .select("id", { count: "exact", head: true })
      .eq("session_id", sessionId);

    if (error) throw error;

    return (count ?? 0) > 0;
  },

  /**
   * Tworzy nowy rekord leada z pełnymi uprawnieniami backendowymi.
   *
   * @param leadData - Payload zgodny z typem insertu tabeli `leads`.
   * @returns Utworzony rekord.
   */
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
