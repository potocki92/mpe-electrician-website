import crypto from "crypto";

import { NextResponse } from "next/server";
import { z } from "zod";

import { sendLeadEmails } from "@/lib/email/actions";
import { leadsService } from "@/lib/supabase/leads-service";
import type { Lead } from "@/types/types";

// Logger
function log(level: "info" | "warn" | "error", message: string, meta?: object) {
  const traceId = crypto.randomUUID();
  console[level](
    JSON.stringify({
      timestamp: new Date().toISOString(),
      level,
      traceId,
      message,
      ...meta,
    }),
  );
}

// Validation
const leadPayloadSchema = z.object({
  leadId: z.string(),
  serviceNames: z.array(z.string()).optional(),
});

export async function POST(req: Request) {
  let payload: z.infer<typeof leadPayloadSchema>;

  try {
    const json = await req.json();
    payload = leadPayloadSchema.parse(json);
  } catch (err: any) {
    log("warn", "Invalid lead payload", { error: err.message });
    return NextResponse.json(
      { error: "Invalid request payload" },
      { status: 400 },
    );
  }

  const { leadId, serviceNames = [] } = payload;

  // 🔥 Fetch lead via service layer
  const lead = await leadsService.getLeadById(leadId);

  if (!lead) {
    log("error", "Lead not found", { leadId });
    return NextResponse.json({ error: "Lead not found" }, { status: 404 });
  }

  async function sendWithRetry(
    lead: Lead,
    serviceNames: string[],
    retries = 3,
    delay = 500,
  ) {
    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        return await Promise.race([
          sendLeadEmails(lead, serviceNames),
          new Promise((_, reject) =>
            setTimeout(() => reject(new Error("Timeout")), 5000),
          ),
        ]);
      } catch (err: any) {
        log("warn", `Attempt ${attempt} failed`, { error: err.message });
        if (attempt === retries) throw err;
        await new Promise((res) => setTimeout(res, delay));
      }
    }
  }

  try {
    const results = await sendWithRetry(lead, serviceNames);

    log("info", "Emails sent successfully", {
      leadId: lead.id,
      serviceCount: serviceNames.length,
      attachment: lead.file_url ? "Sent" : "None",
    });

    return NextResponse.json({
      success: true,
      results,
      attachmentStatus: lead.file_url ? "Sent" : "None",
    });
  } catch (err: any) {
    log("error", "Failed to send emails", {
      leadId: lead.id,
      error: err.message,
    });

    return NextResponse.json(
      { error: "Internal server error while sending emails" },
      { status: 500 },
    );
  }
}
