# Analytics Module

Profesjonalny moduł do śledzenia zdarzeń w aplikacji React/Next.js z separacją na **client**, **server (service)** oraz **core**.  
Zapewnia typowane eventy, batchowanie, retry, oraz integrację z backendem.


## Struktura katalogów

```
/lib/analytics/
├─ client/           # Logika client-side (SPA / PWA)
│  ├─ queue.client.ts      # Kolejka w pamięci, batch, retry
│  ├─ events.client.ts     # Publiczna funkcja trackEvent
│  └─ tracking.client.ts   # Specjalne eventy frontendowe (dataLayer)
├─ core/             # Typy i logika wspólna
│  ├─ types.ts             # Typy eventów i payloadów
│  ├─ sender.ts            # Wysyłka batch z retry
│  ├─ store.backend.ts     # Fire-and-forget backend save
│  ├─ enrich.server.ts     # Enrichment payloadów (geo, device, timestamp)
│  └─ utils.ts             # Pomocnicze funkcje (device detection, sessionId)
├─ server/           # Backend / API / fire-and-forget
│  └─ tracking.server.ts   # Prostota: trackServerEvent(key, options)
```


## Core

### Typy eventów

```ts
export type AnalyticsEvent = "page_view" | "cta_click" | "drawer_open" | "form_submit";

export type TrackEventPayload =
  | PageViewPayload
  | CtaClickPayload
  | DrawerOpenPayload
  | FormSubmitPayload;

export interface PageViewPayload {
  event: "page_view";
  page: string;
  device?: "mobile" | "desktop";
}

export interface FormSubmitPayload {
  event: "form_submit";
  formId: string;
  page?: string;
  device?: "mobile" | "desktop";
  sessionId?: string;
}
```


## Utils

- `getDeviceType(userAgent?: string)` – wykrywa mobile / desktop po UA
- `getSessionId()` – unikalny sessionId dla klienta

## Backend helper

- `storeAnalyticsBackend(events: TrackEventWithGeo[])` – zapis w Supabase / DB
- `enrichServerEvent(payload, { sessionId, userAgent })` – dodaje device, timestamp, geo


## Client (SPA / React)

### Kolejka eventów
- Plik: queue.client.ts
- Batch max 10 eventów
- Retry 3x przy błędzie
- Interval 2s
- Limit kolejki 500 eventów
- Logowanie błędów przez createAppError

### Trackowanie eventów

```tsx
import { trackEvent } from "@/lib/analytics/client/events.client";

trackEvent({
  event: "page_view",
  page: "home",
  device: getDeviceType(),
});
```

### Tracking specjalny (dataLayer)

```tsx
import { trackContactStep, trackContactSubmit } from "@/lib/analytics/client/tracking.client";

trackContactStep({ step: 1, title: "Kontakt" });
trackContactSubmit();
```

## Server / Service

	•	Plik: tracking.server.ts
	•	Fire-and-forget, zapis w backendzie
	•	Automatyczne wzbogacanie eventu:
	•	device → UA
	•	timestamp → ISO string
	•	geo → placeholder lub z IP
	•	Typowy use-case: API route / cron job / worker

  ```tsx
  import { trackServerEvent } from "@/lib/analytics/server/tracking.server";

await trackServerEvent("contact_form", {
  sessionId: "::1",
  userAgent: req.headers.get("user-agent") || undefined,
});
```

### Zalety
	•	Nie blokuje requestów
	•	Bez queue w pamięci → bezpieczne w serverless / Edge
	•	Centralne wzbogacanie eventów
	•	Obsługa błędów przez createAppError


## Błędy i logowanie
	•	Wszystkie błędy logowane przez createAppError z ErrorCode.ANALYTICS_ERROR
	•	Nie używamy console.error bezpośrednio w produkcji
	•	Meta-data dostępne dla developerów (batch, payload, options)

## Najlepsze praktyki
	1.	Client: używaj trackEvent / queue.client.ts → minimalny wpływ na UX
	2.	Backend: używaj trackServerEvent → fire-and-forget + enrichment
	3.	Registry (core) → tylko definicja eventów, nie logika infrastrukturalna
	4.	Device / sessionId / geo → zawsze wzbogacane w tracking layer, nie w registry
	5.	Offline / retry → client queue + localStorage (opcjonalnie)

## Typowy przepływ

### Client SPA:
```
User interaction
      |
      v
trackEvent(payload) -> enqueueEvent -> processQueue -> sendBatch -> storeAnalyticsBackend
```

### Server / API Route:
```
API POST /contact
      |
      v
trackServerEvent("contact_form", { sessionId, userAgent }) -> enrich -> storeAnalyticsBackend
```