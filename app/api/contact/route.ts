import { NextRequest } from "next/server";
import { toNextResponse } from "@/lib/error/toNextResponse";
import { createAppError } from "@/lib/error/error.utils";
import { handleContactForm } from "@/modules/contact/contact.usecase";
import { sendNotificationUseCase } from "@/modules/notification/notification.usecase";
import { trackAnalyticsUseCase } from "@/modules/analytics/analytics.usecase";
import { ContactFormValues } from "@/components/organisms/contact-form/contactSchema";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

/** Pobranie IP klienta */
const getClientIp = (req: NextRequest) => {
  const xForwardedFor = req.headers.get("x-forwarded-for");
  if (xForwardedFor) return xForwardedFor.split(",")[0].trim();
  const xRealIp = req.headers.get("x-real-ip");
  if (xRealIp) return xRealIp;
  const vercelIp = req.headers.get("x-vercel-forwarded-for");
  if (vercelIp) return vercelIp.split(",")[0].trim();
  return "::1";
};

/** Główny POST */
export async function POST(req: NextRequest) {
  const sessionId = getClientIp(req);

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return toNextResponse(
      createAppError({ registryKey: "BAD_REQUEST", userMessage: "Niepoprawny JSON" }),
      sessionId
    );
  }

  const action = (body as any).action as string;
  const data = (body as any).data;

  if (!action || !data) {
    return toNextResponse(
      createAppError({ registryKey: "BAD_REQUEST", userMessage: "Brak action lub data" }),
      sessionId
    );
  }

  try {
    switch (action) {
      case "submitForm":
        return NextResponse.json({
          success: true,
          data: await handleContactForm({
            ...(data as ContactFormValues),
            sessionId,
          }),
        });

      case "sendNotification":
        return NextResponse.json({
          success: true,
          data: await sendNotificationUseCase(data, sessionId),
        });

      case "trackAnalytics":
        return NextResponse.json({
          success: true,
          data: await trackAnalyticsUseCase(data, sessionId),
        });

      default:
        throw createAppError({
          registryKey: "INVALID_INPUT",
          userMessage: "Nieznana akcja",
        });
    }
  } catch (err: unknown) {
    return toNextResponse(err, sessionId);
  }
}