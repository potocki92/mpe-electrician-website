## Warstwa Helpers
Warstwa `lib/helpers` zawiera małe, wielokrotnego użytku funkcje pomocnicze, które nie należą do wyspecjalizowanych domen. Celem katalogu jest centralizacja prostych narzędzi i utrzymanie spójnej jakości kodu narzędziowego.

## Spis treści
- [Przegląd](#przegląd)
- [Struktura](#struktura)
- [Architektura](#architektura)
- [Moduły](#moduły)
  - [date.ts](#datets)
- [Niezawodność i standardy](#niezawodność-i-standardy)
- [Dobre praktyki](#dobre-praktyki)

## Przegląd
`helpers` to warstwa utility o niskim poziomie abstrakcji. Funkcje w tym katalogu powinny być:
- jednoznaczne semantycznie,
- maksymalnie przewidywalne,
- wolne od zależności domenowych,
- łatwe do utrzymania i testowania.

## Struktura
```txt
helpers/
└─ date.ts    # Pomocnicze formatowanie dat i czasu
```

## Architektura
Przepływ użycia helperów:

```txt
Moduł biznesowy / UI
         ↓
helper (np. formatDate)
         ↓
wynik sformatowany do prezentacji
```

Warstwa `helpers` nie przechowuje stanu i nie odpowiada za walidację domenową — dostarcza jedynie bezpieczne operacje wspólne.

## Moduły
### date.ts
- **Opis**: Dostarcza funkcję formatowania daty na czytelny format dla lokalizacji polskiej.
- **Odpowiedzialność**: Zamienia wejściowy string daty na reprezentację `DD.MM.RRRR, GG:MM` zgodną z `pl-PL`.
- **Zastosowanie**: Widoki administracyjne, podsumowania zgłoszeń i miejsca wymagające jednolitego formatu czasu.

## Niezawodność i standardy
- **Pure function**: `formatDate` nie modyfikuje żadnego stanu zewnętrznego.
- **Spójność wyjścia**: Korzysta z jednego locale i stałego zestawu opcji formatujących.
- **Brak zależności od runtime UI**: Funkcja działa niezależnie od React/Next i może być używana w każdej warstwie.

## Dobre praktyki
1. **Nie mieszaj logiki domenowej z helperami**: Reguły biznesowe trzymaj w odpowiednich modułach domenowych.
2. **Dbaj o nazewnictwo**: Nazwa helpera powinna jasno mówić, co robi i jaki zwraca format.
3. **Unikaj efektów ubocznych**: Funkcje pomocnicze powinny być deterministyczne względem argumentów.
4. **Dodawaj testy snapshot lub unit**: Przy zmianach formatu daty zawsze aktualizuj/uzupełniaj testy.
