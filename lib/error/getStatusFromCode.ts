import { ErrorCode } from "./error.types";

/**
 * Mapuje kod domenowy błędu na odpowiadający status HTTP.
 *
 * To centralne miejsce prawdy dla translacji błędów domenowych
 * do odpowiedzi API. Dzięki temu endpointy zwracają spójne statusy.
 *
 * @param code Kod błędu domenowego.
 * @returns HTTP status code.
 */
export const getStatusFromCode = (code: ErrorCode | string): number => {
  switch (code) {
    case "RATE_LIMIT":
      return 429;

    case "BAD_REQUEST":
    case "INVALID_INPUT":
    case "VALIDATION_ERROR":
    case "ANALYTICS_BAD_REQUEST":
      return 400;

    case "AUTH_ERROR":
      return 401;

    case "PERMISSION_DENIED":
      return 403;

    case "NOT_FOUND":
      return 404;

    case "TIMEOUT":
      return 408;

    case "CONFLICT":
      return 409;

    case "ANALYTICS_ERROR":
    case "ANALYTICS_API_ERROR":
    case "NETWORK":
    case "CONTACT_SUBMIT_ERROR":
    case "DATABASE_ERROR":
    case "UPLOAD_ERROR":
      return 500;

    case "NOT_IMPLEMENTED":
      return 501;

    case "EXTERNAL_API_ERROR":
      return 502;

    case "SERVICE_UNAVAILABLE":
      return 503;

    default:
      return 500;
  }
};
