# Audyt hooków (React) – mpe-electrician-website

## Jak analizowałem
- Przejrzałem wszystkie pliki w `hooks/**`.
- Dla każdego hooka sprawdziłem, czy jest używany poza katalogiem `hooks` (komenda `rg -l --glob '!hooks/**' '\\buseX\\b'`).

## Wynik globalny
- W aktualnym stanie repozytorium **żaden hook nie ma referencji poza katalogiem `hooks`**.
- Dodatkowo są puste pliki (`hooks/contact/useContactForm.ts`, `hooks/contact/useContactSteps.ts`, `hooks/index.ts`) i jeden plik z literówką w nazwie (`useCanvasResise.ts` zawiera `useCanvasResize`).

## Inwentaryzacja hooków i rekomendacja

### 1) Core / UI
- `useMediaQuery` – **zostawić** jako bazowy hook pod responsive logic. Jest poprawny pod SSR (`useSyncExternalStore`).
- `useBreakpoint` – **zostawić**, ale tylko jeśli realnie będziesz miał kilka miejsc z breakpointami.
- `useIsMobile` – **usunąć lub zwinąć do helpera** (duplikuje `useBreakpoint("md", "down")` / `useMediaQuery`).
- `useHasMounted` – **zostawić warunkowo** (przydatny tylko jeśli faktycznie rozwiązujesz hydration mismatch).
- `useActiveSection` – **zostawić warunkowo** pod sticky-nav i aktywną sekcję.
- `useStepRender` – **usunąć** (to wrapper na `steps[currentStep]`, overengineering).
- `useWhatsAppLink` – **zostawić jako util/hook** tylko jeśli link jest używany w kilku komponentach.

### 2) Formularze
- `useZodForm` – **zostawić** jako generyczny silnik formularza.
- `useMultiStepForm` – **zostawić tylko wtedy**, gdy naprawdę masz wiele wieloetapowych formularzy.
- `useSteps` (contact) – **usunąć albo scalić z `useMultiStepForm`**; obecnie masz dwa podejścia do kroków (dublowanie odpowiedzialności).
- `useContactDraft` – **zostawić**, jeśli draft ma realną wartość biznesową.
- `useContactSubmit` – **zostawić** (logika domenowa + analytics + anti-duplicate submit).
- `useContactAnalytics` – **zostawić**, ale można też wchłonąć do `useContactSubmit` jeśli śledzenie jest proste.
- `usePortalTarget` – **zostawić warunkowo** (gdy naprawdę używasz portali dynamicznych).
- `useContactServiceLogic` – **usunąć** (cienka fasada nad `useServices` + `useServiceSelection`, mało wartości).
- `useContactForm.ts` – **usunąć** (plik pusty).
- `useContactSteps.ts` – **usunąć** (plik pusty).

### 3) Serwisy
- `useServices` – **zostawić** (fetch + podziały packages/singles).
- `useServiceSelection` – **zostawić** (konkretna logika wyboru i ekskluzywności pakietów).
- `useServiceRecommendations` – **zostawić warunkowo** (jeśli faktycznie renderujesz rekomendacje upsell).

### 4) Scroll / Navbar
- `useScrollPosition` – **zostawić warunkowo** (sticky/animate on scroll).
- `useScrollReveal` – **zostawić warunkowo** (animacje wejścia przez IntersectionObserver).
- `useNavbar` – **zostawić** (bezpieczny accessor contextu).
- `useNavbarActions` – **zostawić** (zamknięcie drawer + scroll offset).

### 5) Canvas / WebGL
- Canvas (`useAnimationFrame`, `useCanvasResize`, `useMousePosition`, `useParticles`) – **zostawić tylko jako moduł opcjonalny**, jeśli używasz efektów particle.
- WebGL (`useWebGLContext`, `useWebGLProgram`, `useWebGLResize`, `useWebGLMousePosition`, `useWebGLVisibility`, `useParticlesRenderer`, `useAdaptiveParticleCount`) – **zostawić jako osobny feature-flag/module**; w przeciwnym razie usunąć cały pakiet.

## Co używać wielokrotnie (tam, gdzie to ma sens)
- `useMediaQuery` / `useBreakpoint`: layout, warianty komponentów, różne CTA dla mobile/desktop.
- `useZodForm`: wszystkie formularze CRUD i lead forms.
- `useScrollPosition`: sticky header, zmiana stylu navbara, pokazywanie "back to top".
- `useScrollReveal`: sekcje landing page z animacją wejścia.
- `useServiceSelection`: każdy ekran, gdzie wybierasz usługi (krok formularza, podsumowanie, edycja).

## Co jest obecnie "bez sensu" (w tym repo w tej chwili)
1. Puste pliki: `hooks/contact/useContactForm.ts`, `hooks/contact/useContactSteps.ts`, `hooks/index.ts`.
2. `useStepRender` – dodaje abstrakcję bez realnej korzyści.
3. Równoległe podejścia do multistep (`useSteps` vs `useMultiStepForm`) – zwiększa koszt utrzymania.
4. Jeśli nie używasz animacji WebGL/Canvas na produkcji – cały zestaw jest kosztownym balastem.

## Plan porządków (praktyczny)
1. Usunąć puste pliki i dodać lint-rule na puste moduły.
2. Zdecydować jedno API dla formularza wieloetapowego (`useMultiStepForm` **albo** `useSteps`).
3. Wydzielić eksperymentalne hooki (`canvas/`, `webgl/`) do modułu feature-flag.
4. Dodać barrel export tylko dla hooków, które realnie mają użytkowników.
5. Zmienić nazwę pliku `useCanvasResise.ts` -> `useCanvasResize.ts` (spójność nazewnictwa).
