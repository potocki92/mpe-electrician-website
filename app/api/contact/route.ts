import { NextRequest, NextResponse } from "next/server";
import { withErrorHandling } from "@/lib/http/withErrorHandling";
import { contactOrchestrator } from "@/modules/contact/contact.orchestrator";
import { getClientIp } from "@/lib/http/getClientIp";

export const runtime = "nodejs";

/**
 * POST /api/contact
 * Walidacja formularza + zapis do bazy + wysyłka powiadomień + tracking
 */
export const POST = withErrorHandling(async (req: NextRequest) => {
  // 1️⃣ Pobranie IP/sessionId
  const sessionId = getClientIp(req);

  // 2️⃣ Pobranie body JSON
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    // jeśli JSON nieprawidłowy, AppError rzuci 400
    throw { registryKey: "BAD_REQUEST", userMessage: "Niepoprawny JSON" };
  }

  // 3️⃣ Wywołanie orchestratora
  const result = await contactOrchestrator({
    ...body,
    sessionId,
  });

  // 4️⃣ Zwrócenie JSON do klienta
  return NextResponse.json({
    success: true,
    data: result,
  });
});