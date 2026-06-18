import { NextResponse } from "next/server";

import { AppError } from "./error";
import { reportError } from "./error.report";
import { ErrorCode } from "./error.types";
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

  // Tylko `AppError` ma bezpieczny komunikat user-facing. Dla pozostałych
  // błędów zwracamy ogólny komunikat — pełne szczegóły trafiają wyłącznie
  // do logów (przez `reportError`), aby nie ujawniać wewnętrznych informacji.
  if (err instanceof AppError) {
    return NextResponse.json(
      { success: false, error: err.userMessage, code: err.code },
      { status: getStatusFromCode(err.code) },
    );
  }

  const code: ErrorCode = "UNKNOWN";
  return NextResponse.json(
    { success: false, error: FALLBACK_MESSAGE, code },
    { status: 500 },
  );
};
