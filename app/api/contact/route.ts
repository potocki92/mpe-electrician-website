// app/api/contact/route.ts
import { NextRequest, NextResponse } from "next/server";

import { getClientIp } from "@/lib/api/getClientIp";
import { withErrorHandling } from "@/lib/api/withErrorHandling";
import { contactOrchestrator } from "@/modules/contact/contact.orchestrator";

export const runtime = "nodejs";

// app/api/contact/route.ts
export const POST = withErrorHandling(async (req: NextRequest) => {
  const sessionId = req.headers.get("x-session-id") ?? getClientIp(req);
  const formData = await req.formData();

  // 1. Pobieramy dane tekstowe z pola 'payload'
  const rawPayload = formData.get("payload") as string;
  const body = rawPayload ? JSON.parse(rawPayload) : {};

  // 2. Pobieramy załącznik
  // Jeśli Twój Zod oczekuje JEDNEGO pliku, używamy .get() zamiast .getAll()
  const file = formData.get("attachments");

  // 3. Łączymy dane - plik musi być instancją klasy File, aby Zod go przepuścił
  const dataForOrchestrator = {
    ...body,
    attachments: file instanceof File ? file : undefined,
  };

  const result = await contactOrchestrator(dataForOrchestrator, sessionId);

  return NextResponse.json({
    success: true,
    data: result,
  });
});