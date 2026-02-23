# `modules` — warstwa use case / orchestracji

Katalog `modules/` zawiera logikę aplikacyjną wysokiego poziomu: scenariusze biznesowe (use case), orchestratory oraz mapowanie i walidację danych wejściowych.

## Cel warstwy

Warstwa `modules` działa jako **bridge między API/UI a warstwami infrastrukturalnymi** (`lib/*`).

- przyjmuje dane wejściowe z endpointów lub orchestratorów,
- waliduje i mapuje payload do modeli domenowych,
- wywołuje usługi niższych warstw (DB, analytics, notification),
- zwraca spójny wynik biznesowy dla warstwy wywołującej.

## Struktura

```txt
modules/
├─ analytics/
│  ├─ analytics.usecase.ts
│  └─ README.md
├─ contact/
│  ├─ contact.mapper.ts
│  ├─ contact.orchestrator.ts
│  ├─ contact.usecase.ts
│  ├─ contact.validation.ts
│  └─ README.md
└─ notification/
   ├─ notification.usecase.ts
   └─ README.md
```

## Zasady projektowe

1. **Single Responsibility**: każdy moduł odpowiada za jeden scenariusz biznesowy.
2. **Bez logiki transportowej**: moduły nie powinny znać szczegółów HTTP/NextResponse.
3. **Standaryzacja błędów**: błędy zwracane przez `createAppError` z kontekstem (`meta`).
4. **Warstwowość**: operacje infra (Supabase, analytics sender, backend API) pozostają w `lib/*`.

## Jak rozszerzać

- dodając nowy use case, umieść go w dedykowanym podfolderze,
- dołóż README opisujący przepływ i kontrakty,
- utrzymuj jawne typy wejścia/wyjścia i JSDoc dla publicznych funkcji.
