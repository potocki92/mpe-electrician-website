/**
 * Metadane logu błędu przekazywane przez warstwy aplikacji.
 */
type LogMeta = Record<string, unknown>;

/**
 * Bezpiecznie serializuje dowolną wartość do postaci JSON-friendly,
 * obsługując referencje cykliczne i obiekty typu `Error`.
 */
const serializeWithCircularSupport = (value: unknown): unknown => {
  if (value === undefined) {
    return undefined;
  }

  const visited = new WeakSet<object>();

  const stringified = JSON.stringify(value, (_key, currentValue: unknown) => {
    if (typeof currentValue === "object" && currentValue !== null) {
      if (visited.has(currentValue)) {
        return "[Circular]";
      }

      visited.add(currentValue);
    }

    if (currentValue instanceof Error) {
      return {
        name: currentValue.name,
        message: currentValue.message,
        stack: currentValue.stack,
        cause: serializeWithCircularSupport(currentValue.cause),
      };
    }

    return currentValue;
  });

  if (stringified === undefined) {
    return undefined;
  }

  return JSON.parse(stringified);
};

/**
 * Konwertuje dowolną wartość do czytelnego stringa wykorzystywanego w logach.
 */
const toReadableString = (value: unknown): string => {
  if (typeof value === "string") {
    return value;
  }

  try {
    return JSON.stringify(serializeWithCircularSupport(value), null, 2);
  } catch {
    return String(value);
  }
};

/**
 * Buduje preferowaną treść komunikatu logu na bazie obiektu błędu.
 */
const getErrorMessage = (err: Error): string => {
  const appErr = err as Error & {
    icon?: string;
    code?: string;
    userMessage?: string;
  };

  if (appErr.icon && appErr.code) {
    return `${appErr.icon} [${appErr.code}] ${appErr.userMessage ?? appErr.message}`;
  }

  return `${appErr.name}: ${appErr.message}`;
};

/**
 * Loguje błąd w ustrukturyzowanym formacie JSON.
 *
 * Obsługuje zarówno klasyczne wyjątki (`Error`), jak i wartości
 * wyrzucone bezpośrednio (`throw "text"`, `throw { ... }`).
 */
export const logError = (err: unknown, context?: string, meta?: LogMeta) => {
  const baseMeta = meta ?? {};

  if (err instanceof Error) {
    const appMeta = (err as Error & { meta?: LogMeta }).meta ?? {};
    const errorPayload = {
      name: err.name,
      message: err.message,
      stack: err.stack,
      cause: serializeWithCircularSupport(err.cause),
      details: serializeWithCircularSupport(err),
    };

    console.error(
      JSON.stringify(
        {
          timestamp: new Date().toISOString(),
          level: "error",
          context,
          message: getErrorMessage(err),
          meta: { ...appMeta, ...baseMeta },
          error: errorPayload,
        },
        null,
        2,
      ),
    );

    return;
  }

  console.error(
    JSON.stringify(
      {
        timestamp: new Date().toISOString(),
        level: "error",
        context,
        message: "Non-Error exception was thrown",
        meta: baseMeta,
        error: {
          type: typeof err,
          value: toReadableString(err),
        },
      },
      null,
      2,
    ),
  );
};
