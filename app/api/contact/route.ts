// app/api/contact/route.ts
import { NextRequest, NextResponse } from "next/server";

import { getClientIp } from "@/lib/api/getClientIp";
import { withErrorHandling } from "@/lib/api/withErrorHandling";
import { contactOrchestrator } from "@/modules/contact/contact.orchestrator";

export const runtime = "nodejs";

// app/api/contact/route.ts
export const POST = withErrorHandling(async (req: NextRequest) => {
  const sessionId = req.headers.get("x-session-id") ?? getClientIp(req);
  const contentType = req.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    const body = (await req.json()) as Record<string, unknown>;
    const result = await contactOrchestrator(body, sessionId);
    return NextResponse.json(result);
  }

  const formData = await req.formData();

  
  const rawPayload = formData.get("payload");

  let body: Record<string, unknown> = {};
  if (typeof rawPayload === "string" && rawPayload.trim().length > 0) {
    try {
      body = JSON.parse(rawPayload) as Record<string, unknown>;
    } catch {
      body = {}
    }
  }

  // 2. Pobieramy załącznik
  // Jeśli Twój Zod oczekuje JEDNEGO pliku, używamy .get() zamiast .getAll()
  const file = formData.get("attachments");

  // 3. Łączymy dane - plik musi być instancją klasy File, aby Zod go przepuścił
  const dataForOrchestrator = {
    ...body,
    attachments: file instanceof File && file.size > 0 ? file : undefined,
  };

  const result = await contactOrchestrator(dataForOrchestrator, sessionId);

  return NextResponse.json(result);
});
