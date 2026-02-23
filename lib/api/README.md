# `lib/api` — warstwa API (klient + helpery route handlers)

Ten katalog zawiera spójny zestaw narzędzi do komunikacji HTTP i obsługi endpointów:

- **typowane kontrakty endpointów** (`types.ts`),
- **uniwersalny klient HTTP** (`httpClient.ts`),
- **gotowe funkcje API dla frontendu** (`api.ts`),
- **owijki błędów dla route handlers** (`api-handler.ts`, `withErrorHandling.ts`),
- **pomocnicze utilsy backendowe** (`getClientIp.ts`, `notification.backend.ts`).

## Struktura plików

```text
lib/api/
├── api.ts
├── api-handler.ts
├── getClientIp.ts
├── httpClient.ts
├── notification.backend.ts
├── README.md
├── types.ts
└── withErrorHandling.ts
```

## Główne zasady

1. Wszystkie wywołania klienckie zwracają `ApiResponse<T>`.
2. Kontrakty endpointów trzymane są centralnie w `types.ts`.
3. `httpClient` sam wybiera JSON albo `FormData`.
4. Route handlery mają ujednoliconą obsługę błędów.

## Kontrakty (`types.ts`)

Dostępne namespace'y:

- `ContactAPI` → endpoint `/api/contact`,
- `NotificationAPI` → endpoint `/api/notifications/send`,
- `AnalyticsAPI` → endpoint `/api/analytics`.

Każdy namespace zawiera:

- `Request`,
- `Response`,
- `endpoint`.

## `httpClient` (frontend/shared)

`httpClient<T>(url, options, timeout = 5000)` obsługuje:

- timeout przez `AbortController`,
- serializację payloadu do JSON,
- automatyczne przejście na `FormData`, gdy payload zawiera `File`/`Blob`,
- parsowanie JSON odpowiedzi przy `application/json`,
- normalizację błędów HTTP i wyjątków runtime.

### Zasady body

- `string` / `FormData` → wysyłane bez zmian,
- obiekt bez danych binarnych → `JSON.stringify` + `Content-Type: application/json`,
- obiekt z danymi binarnymi → `FormData` + pole `payload` z częścią JSON.

## Publiczne API klienckie (`api.ts`)

- `submitContact(data, sessionId?)`
- `sendNotification(data)`
- `sendAnalytics(events)`

Przykład:

```ts
import { submitContact } from "@/lib/api/api";

const result = await submitContact(formValues, "session-123");

if (!result.success) {
  console.error(result.error);
} else {
  console.log(result.data.lead.id);
}
```

## Owijki backendowe

### `withApiHandler`

Owijka dla route handlerów, która:

- zwraca `{ success: true, data }` przy powodzeniu,
- przepuszcza gotowy `NextResponse`,
- mapuje `AppError` na odpowiedni HTTP status,
- zwraca bezpieczny błąd 500 dla nieznanych wyjątków.

### `withErrorHandling`

Lekka owijka, która:

- łapie wyjątki z handlera,
- wzbogaca kontekst o `x-session-id` i IP klienta,
- deleguje finalną odpowiedź do `toNextResponse`.

## Utilsy

### `getClientIp`

Kolejność nagłówków:

1. `x-forwarded-for` (pierwszy IP),
2. `x-real-ip`,
3. `x-vercel-forwarded-for` (pierwszy IP),
4. fallback `::1`.

### `sendNotificationBackend`

Wysyłka webhooka z backendu (best effort):

- jeśli `NOTIFICATION_WEBHOOK_URL` nie jest ustawione, funkcja zwraca sukces,
- jeśli webhook zwróci nie-2xx lub rzuci wyjątek, zwracany jest błąd,
- wyjątki są raportowane przez `reportError`.

## Dobre praktyki

- Dodając nowy endpoint, zacznij od dopisania namespace'u w `types.ts`.
- W `api.ts` twórz cienkie funkcje, które tylko mapują dane na `httpClient`.
- Nie duplikuj obsługi błędów w route handlerach — używaj owijek.
- Dbaj, aby odpowiedzi backendu miały spójny kształt (`success`, `data` / `error`).
