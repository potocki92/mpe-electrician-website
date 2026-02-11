# Analytics Library

Profesjonalny moduł do śledzenia zdarzeń w aplikacji React/Next.js.

---

## Funkcjonalności

- Typowanie zależne od eventu (TS podpowiada wymagane pola)
- Kolejkowanie eventów w pamięci (queue)
- Batchowanie eventów (max 10 eventów / request)
- Retry + timeout (odporność na błędy sieci)
- Nie blokuje UX użytkownika
- Automatyczne dodawanie `sessionId` i `timestamp`
- Łatwe rozszerzanie o nowe typy eventów

---

## Instalacja

Umieść katalog `/lib/analytics/` w projekcie i importuj moduł:

```ts
import { trackEvent, getDeviceType } from "@/lib/analytics";
```

---

## Typy Eventów

```ts
export type AnalyticsEvent = "page_view" | "cta_click" | "drawer_open" | "form_submit";

export interface PageViewPayload {
  event: "page_view";
  page: string;
  device?: "mobile" | "desktop";
}

export interface CtaClickPayload {
  event: "cta_click";
  ctaId: string;
  page?: string;
  device?: "mobile" | "desktop";
}

export interface DrawerOpenPayload {
  event: "drawer_open";
  drawerId: string;
  page?: string;
  device?: "mobile" | "desktop";
}

export interface FormSubmitPayload {
  event: "form_submit";
  formId: string;
  page?: string;
  device?: "mobile" | "desktop";
}

export type TrackEventPayload =
  | PageViewPayload
  | CtaClickPayload
  | DrawerOpenPayload
  | FormSubmitPayload;
```

---

## Przykład użycia

```ts
import { trackEvent, getDeviceType } from "@/lib/analytics";

// Page view
trackEvent({
  event: "page_view",
  page: "home",
  device: getDeviceType(),
});

// CTA click
trackEvent({
  event: "cta_click",
  ctaId: "hero_button",
  page: "home",
  device: getDeviceType(),
});

// Form submit
trackEvent({
  event: "form_submit",
  formId: "contact_form",
  page: "contact",
});
```

---

## Struktura plików

```
/lib/analytics/
├─ index.ts         # eksport modułu
├─ types.ts         # typy eventów i payloadów
├─ events.ts        # publiczna funkcja trackEvent
├─ queue.ts         # kolejka i batchowanie eventów
├─ sender.ts        # wysyłka batch do backendu
├─ utils.ts         # helpery (np. device detection)
├─ session.ts       # sessionId
```

---

## Jak działa system

```
[UI/Component] 
      |
      | trackEvent(payload)
      v
 [queue.ts] enqueueEvent()
      |
      | Dodaje event do eventQueue
      v
 [queue.ts] setInterval -> processQueue()
      |
      | Pobiera batch (max 10 eventów)
      v
 [sender.ts] sendBatch(batch)
      |
      | Dodaje sessionId + timestamp
      | Wysyła POST /api/analytics/edge
      | Retry 3x jeśli fail
      v
 [Backend Analytics API]
```

 ---

 ## Wyjaśnienie przepływu:

 	1.	trackEvent(payload) dodaje event do kolejki (enqueueEvent).
	2.	Eventy trafiają do eventQueue i są batchowane co 2 sekundy.
	3.	Funkcja sendBatch dodaje sessionId i timestamp i wysyła POST na /api/analytics/edge.
	4.	Jeśli wysyłka się nie powiedzie → retry 3x z 500ms opóźnieniem.
	5.	Backend odbiera paczkę eventów i przetwarza je do analityki.

  ---

  ## Uwagi

  	•	Eventy nie blokują UX użytkownika.
	•	Można łatwo rozszerzać eventy i payloady.
	•	Obsługa offline / Web Worker możliwa do implementacji w przyszłości.

 
