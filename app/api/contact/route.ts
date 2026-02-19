import { NextRequest, NextResponse } from "next/server";

import { getClientIp } from "@/lib/api/getClientIp";
import { withErrorHandling } from "@/lib/api/withErrorHandling";
import { createAppError } from "@/lib/error/error.utils";
import { contactOrchestrator } from "@/modules/contact/contact.orchestrator";

export const runtime = "nodejs";

/**
 * POST /api/contact
 * Walidacja formularza + zapis do bazy + wysyłka powiadomień + tracking
 */
export const POST = withErrorHandling(async (req: NextRequest) => {
  const sessionId = getClientIp(req);

  const body = await req.json().catch(() => {
    throw createAppError({
      registryKey: "BAD_REQUEST",
      userMessage: "Niepoprawny JSON",
    });
  });

  const result = await contactOrchestrator(body, sessionId);

  return NextResponse.json({
    success: true,
    data: result,
  });
});
