# `modules/contact` — workflow formularza kontaktowego

`modules/contact` implementuje kompletny scenariusz obsługi formularza kontaktowego: walidację, reguły biznesowe, mapowanie do modelu domenowego oraz zapis leada.

## Struktura i role plików

```txt
contact/
├─ contact.orchestrator.ts  # Punkt wejścia dla payloadu i sessionId
├─ contact.validation.ts    # Walidacja schematu formularza (Zod)
├─ contact.usecase.ts       # Główna logika biznesowa + zapis + analytics
└─ contact.mapper.ts        # Mapowanie danych formularza do LeadInsert
```

## Przepływ danych

```txt
Request/API
   ↓
contactOrchestrator(payload, sessionId)
   ↓
validateContact(payload)
   ↓
handleContactForm(validated + sessionId)
   ├─ anti-duplicate (sessionId)
   ├─ rate limit
   ├─ upload załącznika (opcjonalnie)
   ├─ mapContactToLeadInsert()
   ├─ createLead()
   └─ background analytics (waitUntil)
   ↓
{ success: true, contactId }
```

## Najważniejsze reguły biznesowe

1. Jeden lead na `sessionId` (ochrona przed duplikatem).
2. Ograniczenie częstotliwości wysyłki (`checkFormRateLimit`).
3. Załącznik jest opcjonalny i wysyłany tylko gdy jest instancją `File`.
4. Śledzenie analityki nie blokuje odpowiedzi (`waitUntil` + `Promise.allSettled`).

## Obsługa błędów

- walidacja → `INVALID_INPUT`,
- konflikt sesji → `CONFLICT`,
- limit wysyłek → `RATE_LIMIT`,
- problemy upload/DB → `DATABASE_ERROR`.

Każdy błąd zawiera kontekst w `meta`, co upraszcza observability i debugging.

## Dobre praktyki

- utrzymuj walidację i mapowanie jako osobne kroki,
- nie mieszaj logiki HTTP z logiką use case,
- nowe pola formularza zawsze aktualizuj równolegle w schema + mapper.
