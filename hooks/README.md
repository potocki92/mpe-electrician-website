# Hooks – dokumentacja techniczna

Ten katalog zawiera wszystkie custom hooki używane w aplikacji (UI, formularze kontaktowe, nawigacja, logika usług, animacje scroll i WebGL).

## Struktura

- `contact/` – hooki logiki formularza kontaktowego i submitu.
- `navbar/` – hooki zachowania nawigacji (scroll/hash/menu).
- `scroll/` – hooki wykrywania scrolla i widoczności elementów.
- `service/` – hooki pobierania i selekcji usług.
- `webgl/` – hooki do renderowania tła cząsteczek w WebGL2.
- `canvas/` – dokumentacja hooków canvas (planowane/archiwalne API).
- pliki w katalogu głównym – hooki ogólne (`media query`, `breakpoint`, auth admina, itp.).

## Standardy

- Hooki muszą być bezpieczne dla Next.js App Router (`"use client"` tam, gdzie wymagane).
- Hooki zależne od DOM powinny zawierać cleanup (`removeEventListener`, `disconnect`, `cancelAnimationFrame`).
- API hooków powinno być stabilne i przewidywalne (czytelne nazwy pól zwracanych).

## Szybki indeks plików

- `useMediaQuery.ts` – subskrypcja media query zgodna z React 18 (`useSyncExternalStore`).
- `useBreakpoint.ts` – mapowanie nazw breakpointów na media query.
- `useIsMobile.ts` – uproszczony hook dla mobile viewport.
- `useHasMounted.ts` – flaga renderu klienta.
- `useActiveSection.ts` – aktywna sekcja na podstawie `IntersectionObserver`.
- `components/layout/data-tables/utils/use-data-list.ts` – logika rozwijania i mapowania kolumn listy danych (przeniesiona do modułu tabel).
- `useAdminAuth.ts` – logika sesji/loginu/logoutu admina.
- `useWhatsAppLink.ts` – budowanie linku CTA WhatsApp.
