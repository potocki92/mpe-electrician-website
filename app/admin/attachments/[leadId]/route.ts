import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isAdminOwner } from "@/lib/auth/admin-owner";

const headers = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" };
export async function GET(request: Request, { params }: { params: Promise<{ leadId: string }> }) {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !isAdminOwner(user)) return new NextResponse("Brak dostępu", { status: 403, headers });
  const { leadId } = await params;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(leadId)) return new NextResponse("Nie znaleziono pliku", { status: 404, headers });
  const { data: lead } = await supabase.from("leads").select("file_url").eq("id", leadId).maybeSingle();
  if (!lead?.file_url) return new NextResponse("Nie znaleziono pliku", { status: 404, headers });

  // Old records keep their existing storage URL. Only sign objects in the expected bucket.
  let path: string;
  try {
    const url = new URL(lead.file_url);
    const prefix = "/storage/v1/object/public/lead-attachments/";
    if (url.origin !== new URL(process.env.NEXT_PUBLIC_SUPABASE_URL!).origin || !url.pathname.startsWith(prefix)) throw new Error();
    path = decodeURIComponent(url.pathname.slice(prefix.length));
    if (!path || path.split("/").some(part => part === ".." || part === "." || !part)) throw new Error();
  } catch {
    return new NextResponse("Nie znaleziono pliku", { status: 404, headers });
  }
  const { data, error: signingError } = await supabase.storage.from("lead-attachments").createSignedUrl(path, 120);
  if (signingError || !data?.signedUrl) return new NextResponse("Nie udało się otworzyć pliku", { status: 404, headers });
  return NextResponse.redirect(data.signedUrl, { status: 307, headers });
}
