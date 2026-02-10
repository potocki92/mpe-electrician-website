import { NextResponse } from "next/server";

import { sendLeadEmails } from "@/lib/email/actions";

export async function POST(req: Request) {
  try {
    const { lead, serviceNames } = await req.json();

    if (!lead) return NextResponse.json({ error: "No data" }, { status: 400 });

    const results = await sendLeadEmails(lead, serviceNames);

    return NextResponse.json({
      success: true,
      results,
      attachmentStatus: lead.file_url ? "Sent" : "None",
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
