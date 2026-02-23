## Warstwa Supabase
Warstwa `lib/supabase` odpowiada za całą komunikację aplikacji z bazą danych i usługami Supabase (auth, tabele, storage, rate limit). Katalog rozdziela klientów na konteksty uruchomienia (browser/server/admin) oraz grupuje operacje domenowe w dedykowanych modułach zapytań i serwisach.

## Spis treści
- [Przegląd](#przegląd)
- [Struktura](#struktura)
- [Architektura](#architektura)
- [Moduły](#moduły)
  - [client.ts](#clientts)
  - [server.ts](#serverts)
  - [admin.ts](#admints)
  - [admin-queries.ts](#admin-queriests)
  - [services-queries.ts](#services-queriests)
  - [leads-service.ts](#leads-servicets)
  - [leads-service-admin.ts](#leads-service-admints)
  - [form-rate-limit-queries.ts](#form-rate-limit-queriests)
- [Bezpieczeństwo i dobre praktyki](#bezpieczeństwo-i-dobre-praktyki)

## Przegląd
Warstwa została podzielona tak, aby ograniczyć ryzyko błędnego użycia uprawnień:
1. **Browser client** (`client.ts`) – operacje wykonywane po stronie przeglądarki i publicznych endpointów auth.
2. **Server client** (`server.ts`) – operacje SSR/Server Components z obsługą cookies użytkownika.
3. **Admin client** (`admin.ts`) – operacje serwerowe z kluczem `service_role` (bez RLS), np. upload plików, zapis leadów, rate limiting.

Dodatkowo moduły `*-queries` i `*-service` ukrywają detale zapytań SQL/PostgREST, dzięki czemu komponenty i warstwa API korzystają z prostych, stabilnych funkcji biznesowych.

## Struktura
```txt
supabase/
├─ README.md                    # Dokumentacja warstwy Supabase
├─ client.ts                    # Klient browserowy (anon key)
├─ server.ts                    # Klient serwerowy (SSR + cookies)
├─ admin.ts                     # Klient administracyjny (service role)
├─ admin-queries.ts             # Logowanie admina, sesja, zarządzanie leadami
├─ services-queries.ts          # CRUD usług
├─ leads-service.ts             # Odczyt pojedynczego leada
├─ leads-service-admin.ts       # Operacje administracyjne leadów i upload załączników
└─ form-rate-limit-queries.ts   # Ograniczanie częstotliwości wysyłki formularza
```

## Architektura
1. Operacje użytkownika (UI/Auth)
```txt
Komponent / akcja UI
      ↓
services-queries.ts / admin-queries.ts / leads-service.ts
      ↓
createClient() [client.ts]
      ↓
Supabase (RLS + polityki publiczne)
```

2. Operacje uprzywilejowane (backend)
```txt
API route / server action
      ↓
leads-service-admin.ts / form-rate-limit-queries.ts
      ↓
createAdminClient() [admin.ts]
      ↓
Supabase (service_role, bez RLS)
```

3. Operacje SSR/session-aware
```txt
Server Component / middleware
      ↓
createClient() [server.ts]
      ↓
Supabase (sesja z cookies)
```

## Moduły
### client.ts
- **Opis**: Fabryka klienta Supabase dla środowiska przeglądarki.
- **Odpowiedzialność**: Używa `NEXT_PUBLIC_SUPABASE_URL` i `NEXT_PUBLIC_SUPABASE_ANON_KEY` do tworzenia klienta bez uprawnień administracyjnych.

### server.ts
- **Opis**: Fabryka klienta Supabase dla środowiska serwerowego (Next.js SSR).
- **Odpowiedzialność**: Integruje klienta z `cookies()` tak, aby odczytywać i odświeżać sesję użytkownika.
- **Uwaga**: Klient powinien być tworzony per żądanie, nie globalnie.

### admin.ts
- **Opis**: Fabryka klienta administracyjnego z rolą serwisową.
- **Odpowiedzialność**: Waliduje wymagane zmienne środowiskowe i tworzy klienta do operacji backendowych wymagających pełnych uprawnień.

### admin-queries.ts
- **Opis**: Zestaw zapytań dla panelu administracyjnego.
- **Zakres**:
  - logowanie/wylogowanie admina,
  - pobieranie sesji,
  - pobieranie i aktualizacja leadów,
  - usuwanie leadów.

### services-queries.ts
- **Opis**: Operacje CRUD dla tabeli `services`.
- **Zakres**:
  - lista usług publicznych (`is_active = true`),
  - lista pełna dla admina,
  - tworzenie, aktualizacja i usuwanie,
  - szybki toggle widoczności usługi.

### leads-service.ts
- **Opis**: Lekki serwis odczytu leada po `id`.
- **Odpowiedzialność**: Udostępnia prosty interfejs do pobrania pełnego rekordu i bezpiecznie zwraca `null` przy błędzie.

### leads-service-admin.ts
- **Opis**: Operacje administracyjne na leadach i załącznikach.
- **Zakres**:
  - upload plików do bucketu `lead-attachments`,
  - sprawdzenie istnienia leada po `session_id`,
  - tworzenie nowego leada.

### form-rate-limit-queries.ts
- **Opis**: Mechanizm ograniczania wysyłki formularza kontaktowego.
- **Mechanika**:
  - pomija limit dla środowiska lokalnego (`::1`, `127.0.0.1`),
  - odczytuje ostatni submit z tabeli `form_rate_limit`,
  - zwraca `retryAfter` jeśli limit nie wygasł,
  - aktualizuje/zakłada rekord przez `upsert`.

## Bezpieczeństwo i dobre praktyki
1. **Nie używaj `createAdminClient()` po stronie klienta** – klucz service role musi pozostać wyłącznie na backendzie.
2. **Twórz klienta per wywołanie** – szczególnie w SSR/edge, by uniknąć wycieków kontekstu sesji.
3. **Wymuszaj obsługę błędów** – moduły query/service powinny rzucać lub mapować błędy konsekwentnie.
4. **Rozdzielaj odczyt i mutacje** – ułatwia testowanie, audyt i kontrolę uprawnień.
5. **Centralizuj logikę DB** – komponenty UI nie powinny budować zapytań bezpośrednio.
