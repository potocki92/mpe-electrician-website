import { AppError } from "./error";
import { reportError } from "./error.utils";
import { NextResponse } from "next/server";

export const toNextResponse = (err: unknown, sessionId?: string) => {
  reportError(err, "[Routing]", { sessionId });

  let message = "Coś poszło nie tak";
  let status = 500;
  let code = "UNKNOWN";

  if (err instanceof AppError) {
    message = err.userMessage;
    code = err.code;

    switch (err.code) {
      case "RATE_LIMIT":
        status = 429;
        break;
      case "BAD_REQUEST":
      case "INVALID_INPUT":
        status = 400;
        break;
      case "NOT_FOUND":
        status = 404;
        break;
      case "ANALYTICS_ERROR":
      case "NETWORK":
      case "CONTACT_SUBMIT_ERROR":
      case "DATABASE_ERROR":
        status = 500;
        break;
      default:
        status = 500;
    }
  }
// 4️⃣ Jeśli to zwykły Error, ustawiamy 500
  else if (err instanceof Error) {
    message = err.message || message;
    status = 500;
    code = "UNKNOWN";
  }

  // 5️⃣ Jeśli coś dziwnego (nie Error), traktujemy jako UNKNOWN
  else {
    message = typeof err === "string" ? err : JSON.stringify(err);
    status = 500;
    code = "UNKNOWN";
  }

  // 6️⃣ Zwracamy jednolity JSON dla frontu
  return NextResponse.json(
    { success: false, error: message, code },
    { status }
  );
};