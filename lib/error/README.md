# `lib/error` — standaryzacja błędów

Wspólna warstwa obsługi błędów dla frontendu i backendu.

## Zawartość

- `error.ts` — bazowe klasy / fabryki błędów aplikacyjnych.
- `error.types.ts` — typy i kontrakty błędów.
- `error.registry.ts` — mapa kodów i konfiguracji błędów.
- `error.logger.ts` — logowanie błędów.
- `error.report.ts` — raportowanie do zewnętrznych integracji.
- `error.utils.ts` — helpery pomocnicze.
- `getStatusFromCode.ts` — mapowanie kodów błędu na HTTP status.
- `toNextResponse.ts` — konwersja błędu na `NextResponse`.

## Cel

Zapewnić jednolity format błędów, przewidywalne statusy HTTP i centralny punkt monitorowania.
