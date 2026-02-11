import { NextResponse } from "next/server";
import { sendLeadEmails } from "@/lib/email/actions";
import type { Lead } from "@/types/types";
import { z } from "zod";
import crypto from "crypto";

// ✅ Dedicated simple logger
function log(level: "info" | "warn" | "error", message: string, meta?: object) {
  const traceId = crypto.randomUUID();
  console[level](
    JSON.stringify({
      timestamp: new Date().toISOString(),
      level,
      traceId,
      message,
      ...meta,
    })
  );
}

// ✅ Payload validation using Zod
const leadPayloadSchema = z.object({
  lead: z.object({
    id: z.string(),
    email: z.string().email(),
    file_url: z.string().optional(),
  }),
  serviceNames: z.array(z.string()).optional(),
});

/**
 * Enterprise-ready endpoint for sending lead emails.
 *
 * Features:
 * - Payload validation using Zod
 * - Retry + timeout for sendLeadEmails
 * - Structured logging with traceId
 * - Safe error responses (no sensitive data exposed)
 * - Returns detailed status of each email and attachment
 *
 * @param req - Incoming Request object
 * @returns NextResponse JSON with success status and results
 */
export async function POST(req: Request) {
  // 1️⃣ Parse and validate payload
  let payload: z.infer<typeof leadPayloadSchema>;
  try {
    const json = await req.json();
    payload = leadPayloadSchema.parse(json);
  } catch (err: any) {
    log("warn", "Invalid lead payload", { error: err.message });
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }

  const { lead, serviceNames } = payload;

  /**
   * Helper function to send emails with retry and timeout.
   * @param lead - Lead data
   * @param serviceNames - Optional list of services
   * @param retries - Number of retry attempts (default 3)
   * @param delay - Delay between retries in ms (default 500)
   * @returns Result of sendLeadEmails
   */
  async function sendWithRetry(
    lead: Lead,
    serviceNames?: string[],
    retries = 3,
    delay = 500
  ) {
    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        return await Promise.race([
          sendLeadEmails(lead, serviceNames),
          new Promise((_, reject) =>
            setTimeout(() => reject(new Error("Timeout")), 5000)
          ),
        ]);
      } catch (err: any) {
        log("warn", `Attempt ${attempt} failed`, { error: err.message });
        if (attempt === retries) throw err;
        await new Promise((res) => setTimeout(res, delay));
      }
    }
  }

  // 3️⃣ Send emails
  let results: any;
  try {
    results = await sendWithRetry(lead, serviceNames);
    log("info", "Emails sent successfully", {
      leadId: lead.id,
      serviceCount: serviceNames?.length ?? 0,
      attachment: lead.file_url ? "Sent" : "None",
    });
  } catch (err: any) {
    log("error", "Failed to send emails", { leadId: lead.id, error: err.message });
    return NextResponse.json(
      { error: "Internal server error while sending emails" },
      { status: 500 }
    );
  }

  // 4️⃣ Return final status
  return NextResponse.json({
    success: true,
    results,
    attachmentStatus: lead.file_url ? "Sent" : "None",
  });
}
