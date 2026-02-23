## Warstwa Services
Warstwa `lib/services` odpowiada za wspólne modele usług oraz reguły walidacji konfliktów wyboru usług. Stanowi punkt centralny dla logiki używanej przez formularze i inne moduły selekcji ofert.

## Spis treści
- [Przegląd](#przegląd)
- [Struktura](#struktura)
- [Architektura](#architektura)
- [Moduły](#moduły)
  - [types.ts](#typests)
  - [service-collision.ts](#service-collisionts)
- [Obsługa błędów i stabilność](#obsługa-błędów-i-stabilność)
- [Dobre praktyki](#dobre-praktyki)

## Przegląd
`services` izoluje reguły wyboru usług od warstwy prezentacji. Dzięki temu komponenty UI nie muszą znać szczegółów relacji między usługami, a logika konfliktów jest utrzymywana w jednym miejscu.

Zakres odpowiedzialności:
- definiowanie kontraktów typów dla wyniku analizy konfliktu,
- ocena kolizji między usługami prostymi i pakietowymi,
- zapewnienie czytelnego wyniku do dalszej obsługi przez UI i walidację.

## Struktura
```txt
services/
├─ service-collision.ts    # Algorytm wykrywania konfliktów wyboru usług
└─ types.ts                # Typy wynikowe wykorzystywane przez logikę kolizji
```

## Architektura
Cykl decyzji o konflikcie usług:

```txt
Akcja użytkownika: wybór usługi
          ↓
detectServiceCollision()      [service-collision.ts]
          ↓
CollisionResult               [types.ts]
          ↓
UI / walidacja blokuje lub akceptuje wybór
```

Reguły ogólne:
- wybór pakietu (`ServiceType.COMPLEX`) koliduje z każdą istniejącą usługą,
- wybór pojedynczej usługi koliduje, jeśli już wybrano pakiet,
- brak wcześniejszych wyborów oznacza brak konfliktu.

## Moduły
### types.ts
- **Opis**: Definiuje niemutowalny kontrakt `CollisionResult`.
- **Odpowiedzialność**: Przenosi minimalny zestaw informacji potrzebnych do decyzji (`hasCollision`, `conflictingIds`).
- **Dlaczego to ważne**: Upraszcza integrację z UI i ogranicza ryzyko niespójnych formatów wyniku.

### service-collision.ts
- **Opis**: Realizuje wykrywanie konfliktów pomiędzy nowo wybieraną usługą a aktualnym stanem zaznaczeń.
- **Odpowiedzialność**: Rozpoznaje typ usługi, znajduje konflikty pakietowe i zwraca pełną listę kolidujących identyfikatorów.
- **Dlaczego to ważne**: Chroni przed niepoprawnymi kombinacjami usług na poziomie logiki biznesowej.

## Obsługa błędów i stabilność
- **Zachowanie bezpieczne domyślnie**: Puste `selectedServices` zwraca brak kolizji.
- **Odporność na brak danych referencyjnych**: Algorytm działa defensywnie, gdy `services.find` nie znajdzie rekordu.
- **Brak mutacji wejścia**: Funkcja operuje na `readonly` kolekcjach i zwraca nową strukturę wyniku.

## Dobre praktyki
1. **Rozszerzaj reguły w jednym miejscu**: Nowe zasady kolizji dodawaj wyłącznie w `detectServiceCollision`.
2. **Trzymaj wynik płaski i czytelny**: Nie dodawaj do `CollisionResult` danych zależnych od UI.
3. **Testuj scenariusze graniczne**: Pakiet + pojedyncze, pojedyncze + pakiet, brak wyboru, nieznane ID.
4. **Unikaj duplikowania reguł w komponentach**: UI powinno konsumować wynik, a nie implementować własne warunki.
