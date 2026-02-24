# `lib/utils` — Warstwa narzędzi ogólnego przeznaczenia

Folder `lib/utils` zawiera lekkie, wielokrotnego użytku funkcje pomocnicze, które wspierają komponenty UI i logikę prezentacyjną bez wiązania ich z konkretną domeną biznesową.

Cele warstwy:
- **Reużywalność** — funkcje używane w wielu modułach.
- **Przewidywalność** — małe API, brak ukrytych efektów ubocznych.
- **Czytelność** — utility opisane tak, by nowa osoba w projekcie mogła szybko zrozumieć ich sens.

---

## Spis treści
- [Struktura folderu](#struktura-folderu)
- [Opis plików](#opis-plików)
  - [`debounce.ts`](#debouncets)
  - [`formatters.ts`](#formattersts)
  - [`components/layout/data-tables/utils/generate-columns-from-data.ts`](#generatecolumnfromdatats)
- [Wzorce użycia](#wzorce-użycia)
- [Dobre praktyki](#dobre-praktyki)

---

## Struktura folderu

```txt
lib/utils/
├─ README.md                 # Dokumentacja warstwy utils
├─ debounce.ts               # Ograniczanie częstotliwości wywołań funkcji
├─ formatters.ts             # Formatowanie linków (mailto:, tel:)
└─ components/layout/data-tables/utils/generate-columns-from-data.ts # Dynamiczne generowanie kolumn z obiektów danych
```

---

## Opis plików

### `debounce.ts`
**Rola:** tworzy opóźnioną wersję funkcji (`debounced function`).

**Zastosowanie:**
- input search,
- resize/scroll listeners,
- akcje wykonywane często i seryjnie.

**Jak działa:**
- każde kolejne wywołanie resetuje timer,
- funkcja wykonuje się dopiero po upływie `delay` od ostatniego wywołania.

**Korzyść:**
- mniejsze obciążenie UI i logiki obliczeniowej.

---

### `formatters.ts`
**Rola:** normalizacja wartości URL kontaktowych.

**Zachowanie `getFormattedHref(url)`**:
- jeśli string zawiera `@` i nie ma prefiksu `mailto:`, dodaje `mailto:`,
- jeśli wygląda jak numer telefonu i nie ma `tel:`, dodaje `tel:` oraz usuwa spacje,
- w pozostałych przypadkach zwraca wejście bez zmian.

**Przykłady:**
- `kontakt@mpe.pl` → `mailto:kontakt@mpe.pl`
- `+48 123 456 789` → `tel:+48123456789`
- `https://example.com` → `https://example.com`

---

### `components/layout/data-tables/utils/generate-columns-from-data.ts`
**Rola:** generuje definicje kolumn tabeli na podstawie obiektu przykładowego rekordu.

**Składa się z dwóch elementów:**
1. `flattenObject` — spłaszcza zagnieżdżone obiekty do notacji kropkowej (`a.b.c`).
2. `generateColumnsFromData` — buduje listę kolumn (`DataColumn<T>[]`) z kluczy rekordu.

**Reguły:**
- pomija pole `id`,
- nagłówki tworzy przez `key.toUpperCase()`,
- wspiera zagnieżdżone struktury przez flattening.

**Korzyść:**
- szybka konfiguracja tabel bez ręcznego pisania kolumn dla każdego widoku.

---

## Wzorce użycia

```ts
import { debounce } from "@/lib/utils/debounce";
import { getFormattedHref } from "@/lib/utils/formatters";
import { generateColumnsFromData } from "@/components/layout/data-tables/utils/generate-columns-from-data";

const onSearch = debounce((value: string) => {
  console.log("Query:", value);
}, 250);

const phoneHref = getFormattedHref("+48 500 400 300");

const columns = generateColumnsFromData({
  id: "1",
  name: "MPE",
  address: { city: "Kraków", street: "Testowa 1" },
});
```

---

## Dobre praktyki

1. **Utrzymuj utils czyste i deterministyczne** (ta sama wartość wejścia = ten sam wynik).
2. **Nie mieszaj tu logiki domenowej** (np. reguł biznesowych kontaktu/leadów).
3. **Dodawaj JSDoc do każdej funkcji eksportowanej**.
4. **Przy rozbudowie API utility utrzymuj kompatybilność wsteczną** lub dokumentuj breaking changes.
