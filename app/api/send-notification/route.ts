import { sendAdminEmail } from "@/lib/email/sendAdminEmail";
import { sendClientConfirmation } from "@/lib/email/sendClientConfirmation";
import { NextResponse } from "next/server";
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { lead } = body;

    if (!lead) {
      return NextResponse.json({ error: "Missing lead data" }, { status: 400 });
    }

    // Przygotowanie danych (mapowanie nazw pól z formularza na te w mailu)
    const emailLead = {
      ...lead,
      service_type: Array.isArray(lead.serviceType)
        ? lead.serviceType
        : [lead.serviceType],
    };

    // Wysyłka równoległa
    const [adminRes, clientRes] = await Promise.all([
      sendAdminEmail(emailLead),
      sendClientConfirmation(emailLead),
    ]);

    return NextResponse.json({ success: true, adminRes, clientRes });
  } catch (error: any) {
    console.error("Email API Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
