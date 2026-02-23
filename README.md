<div align="center">
  <a href="https://v0-electrician-website-design-flame.vercel.app">
    <img src="./public/images/brand.png" alt="MPE Electrician Logo" width="150" height="auto" />
  </a>

  <h1>MPE Electrician Website</h1>

  <p>
    Nowoczesna, w pełni responsywna platforma internetowa dla usług elektroinstalacyjnych.
  </p>

  <p>
    <a href="https://v0-electrician-website-design-flame.vercel.app">
      <img src="https://img.shields.io/badge/Status-Live_Demo-success?style=flat-square" alt="Live Demo" />
    </a>
    <img src="https://img.shields.io/badge/Next.js-15/16-black?style=flat-square&logo=next.js" alt="Next.js" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=flat-square&logo=tailwind-css" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Supabase-Enabled-3ECF8E?style=flat-square&logo=supabase" alt="Supabase" />
  </p>

  <br />

  <a href="https://v0-electrician-website-design-flame.vercel.app"><strong>➥ Zobacz Live Demo</strong></a>
</div>
---

## 📄 O Projekcie

Projekt łączy estetyczny design z wysoką wydajnością oraz zaawansowanym zapleczem technologicznym. Strona została zaprojektowana z myślą o konwersji, oferując intuicyjny interfejs użytkownika, szybki dostęp do kluczowych informacji o usługach oraz niezawodny system kontaktowy.

---

## 📸 Przegląd Projektu

Pełna responsywność i obsługa trybu ciemnego/jasnego.

| Widok Desktop (Dark Mode) | Widok Mobile (Light Mode) |
|:---:|:---:|
| <img src="/screenshot-desktop.png" alt="Desktop screenshot" width="90%" style="border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);"/> | <img src="/screenshot-mobile.png" alt="Mobile screenshot" width="90%" style="border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);"/> |
---

## 🚀 Główne Funkcje

* **Responsive Design:** Optymalizacja pod urządzenia mobilne, tablety i komputery stacjonarne.
* **System Rezerwacji/Kontaktu:** Zaawansowane formularze obsługiwane przez `React Hook Form` oraz `Zod`.
* **Integracja z Supabase:** Bezpieczne zarządzanie danymi i uwierzytelnianie.
* **Dynamiczne Animacje:** Płynne przejścia i interakcje z wykorzystaniem `Motion` (Framer Motion).
* **Dark & Light Mode:** Pełne wsparcie dla motywów systemowych i manualnych (`next-themes`).
* **Wysyłka E-mail:** Automatyczne powiadomienia z wykorzystaniem serwisu `Resend`.

---

## 🛠️ Stack Technologiczny

Aplikacja została zbudowana w oparciu o najnowsze standardy i narzędzia w ekosystemie React.

### Frontend
* **Framework:** [Next.js 15/16](https://nextjs.org/) (App Router)
* **Język:** TypeScript
* **Stylizacja:** [Tailwind CSS 4](https://tailwindcss.com/) (wraz z `tailwindcss-animate`)
* **Komponenty UI:** Radix UI / Shadcn (Customized)
* **Ikony:** Lucide React

### Backend & Narzędzia
* **Database/BaaS:** [Supabase](https://supabase.com/) (SSR Support)
* **Walidacja Formularzy:** React Hook Form + Zod
* **E-maile transakcyjne:** Resend API
* **Analityka:** Vercel Analytics
* **Deployment:** Vercel

---

## 🖼️ Obrazki w Next.js — rekomendacja dla tego projektu

**Krótko: dla tej strony polecam korzystać z natywnej optymalizacji Next.js (`next/image`).**

Dlaczego właśnie tutaj:
* to projekt marketingowy, gdzie duże sekcje graficzne mocno wpływają na LCP i UX,
* większość grafik jest lokalna (`/public/images`), więc Next dobrze obsłuży responsywne warianty,
* przy deployu na Vercel optymalizacja obrazów działa stabilnie i zwykle daje realny zysk wydajności.

Co zostało ustawione:
* wyłączono tryb `unoptimized`,
* zostawiono optymalizację Next domyślnie aktywną,
* dodano nowoczesne formaty (`AVIF`, `WebP`) i cache TTL (`minimumCacheTTL`).

Kiedy wrócić do `unoptimized: true`:
* jeśli przeniesiesz projekt na hosting bez wsparcia Image Optimization API,
* jeśli pojawią się problemy z endpointem `/_next/image` na docelowym środowisku.

---

## 📦 Instalacja i Uruchomienie

Aby uruchomić projekt lokalnie, wykonaj poniższe kroki:

1.  **Sklonuj repozytorium:**
    ```bash
    git clone [https://github.com/potocki92/mpe-electrician-website.git](https://github.com/potocki92/mpe-electrician-website.git)
    cd mpe-electrician-website
    ```

2.  **Zainstaluj zależności:**
    Używamy `pnpm` (zgodnie z plikiem lock), ale `npm` również zadziała.
    ```bash
    pnpm install
    # lub
    npm install
    ```

3.  **Skonfiguruj zmienne środowiskowe:**
    Stwórz plik `.env.local` w głównym katalogu i uzupełnij dane dostępowe:
    ```env
    # Supabase Connect
    NEXT_PUBLIC_SUPABASE_URL=twoj_url_projektu
    NEXT_PUBLIC_SUPABASE_ANON_KEY=twoj_klucz_anonimowy
    ```

4.  **Uruchom serwer deweloperski:**
    ```bash
    npm run dev
    ```

Otwórz [http://localhost:3000](http://localhost:3000) w swojej przeglądarce.

---

## 📝 Dostępne Skrypty

* `npm run dev` – uruchamia serwer w trybie deweloperskim z Hot Module Replacement.
* `npm run build` – tworzy zoptymalizowaną wersję produkcyjną aplikacji.
* `npm run start` – uruchamia lokalnie zbudowaną wersję produkcyjną.
* `npm run lint` – analizuje kod w poszukiwaniu błędów (ESLint).

---

## 👨‍💻 Autor

Projekt stworzony przez **potocki92**.

---
<div align="center">
  <sub>Built with ⚡️ using Next.js and Vercel.</sub>
</div>
