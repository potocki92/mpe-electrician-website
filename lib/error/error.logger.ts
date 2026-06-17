/**
 * Metadane logu błędu przekazywane przez warstwy aplikacji.
 */
type LogMeta = Record<string, unknown>;

/**
 * Bezpiecznie serializuje dowolną wartość do postaci JSON-friendly,
 * obsługując referencje cykliczne i obiekty typu `Error`.
 *
 * Cykle wykrywane są po **ścieżce** (zbiór przodków), a nie globalnie —
 * dzięki temu referencje współdzielone, ale niecykliczne (struktury typu
 * „diament"), nie są błędnie oznaczane jako `[Circular]`.
 */
const serializeWithCircularSupport = (value: unknown): unknown => {
  const ancestors = new WeakSet<object>();

  const walk = (current: unknown): unknown => {
    if (current === null || typeof current !== "object") {
      return current;
    }

    if (ancestors.has(current)) {
      return "[Circular]";
    }

    ancestors.add(current);
    try {
      if (current instanceof Error) {
        return {
          name: current.name,
          message: current.message,
          stack: current.stack,
          cause: walk(current.cause),
        };
      }

      if (typeof (current as { toJSON?: unknown }).toJSON === "function") {
        return walk((current as { toJSON: () => unknown }).toJSON());
      }

      if (Array.isArray(current)) {
        return current.map((item) => walk(item));
      }

      const result: Record<string, unknown> = {};
      for (const [key, item] of Object.entries(current)) {
        result[key] = walk(item);
      }
      return result;
    } finally {
      ancestors.delete(current);
    }
  };

  return walk(value);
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
