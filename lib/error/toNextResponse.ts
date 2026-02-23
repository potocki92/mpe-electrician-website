import { NextResponse } from "next/server";

import { AppError } from "./error";
import { reportError } from "./error.report";
import { getStatusFromCode } from "./getStatusFromCode";

/**
 * Rozszerzony kontekst dołączany do raportowania błędów endpointu.
 */
type ErrorContext = Record<string, unknown> & {
  sessionId?: string;
  clientIp?: string;
};

const FALLBACK_MESSAGE = "Coś poszło nie tak";

/**
 * Konwertuje przechwycony błąd (`unknown`) do spójnej odpowiedzi `NextResponse`.
 *
 * Dodatkowo raportuje błąd przez centralny reporter.
 *
 * @param err Dowolna wartość błędu z bloku `catch`.
 * @param context Kontekst diagnostyczny operacji.
 * @returns Ustandaryzowana odpowiedź JSON z kodem i komunikatem błędu.
 */
export const toNextResponse = (err: unknown, context?: ErrorContext) => {
  reportError(err, "[Routing]", context);

  let message = FALLBACK_MESSAGE;
  let status = 500;
  let code: string = "UNKNOWN";

  if (err instanceof AppError) {
    message = err.userMessage;
    code = err.code;
    status = getStatusFromCode(err.code);
  } else if (err instanceof Error) {
    message = err.message || message;
  } else {
    message = typeof err === "string" ? err : JSON.stringify(err);
  }

  return NextResponse.json({ success: false, error: message, code }, { status });
};
