<div align="center">
  <a href="https://v0-electrician-website-design-flame.vercel.app">
    <img src="./public/images/brand.png" alt="MPE Electrician Logo" width="150" height="auto" />
  </a>

  <h1>MPE Electrician Website</h1>

  <p>
    Nowoczesna, szybka i responsywna strona usług elektroinstalacyjnych oparta o Next.js App Router.
  </p>

  <p>
    <a href="https://v0-electrician-website-design-flame.vercel.app">
      <img src="https://img.shields.io/badge/Status-Live_Demo-success?style=flat-square" alt="Live Demo" />
    </a>
    <img src="https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js" alt="Next.js" />
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react" alt="React" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=flat-square&logo=tailwind-css" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Supabase-Enabled-3ECF8E?style=flat-square&logo=supabase" alt="Supabase" />
  </p>

  <a href="https://v0-electrician-website-design-flame.vercel.app"><strong>➥ Zobacz Live Demo</strong></a>
</div>

---

## Spis treści

- [O projekcie](#o-projekcie)
- [Najważniejsze funkcje](#najważniejsze-funkcje)
- [Stack technologiczny](#stack-technologiczny)
- [Struktura projektu](#struktura-projektu)
- [Wymagania](#wymagania)
- [Szybki start](#szybki-start)
- [Zmienne środowiskowe](#zmienne-środowiskowe)
- [Skrypty](#skrypty)
- [Baza danych (Supabase)](#baza-danych-supabase)
- [Deploy](#deploy)

---

## O projekcie

Projekt został przygotowany jako strona marketingowo-kontaktowa dla usług elektrycznych.
Priorytetami są:

- wysoka wydajność (Core Web Vitals),
- przejrzysta ścieżka kontaktu,
- dobra czytelność na mobile i desktop,
- gotowość do dalszej rozbudowy (moduły, typowanie, podział na warstwy).

---

## Najważniejsze funkcje

- **Responsywny interfejs** — dopasowanie do telefonów, tabletów i desktopu.
- **Rozbudowane formularze kontaktowe** — walidacja przez `react-hook-form` + `zod`.
- **Integracja z Supabase** — zapisywanie danych oraz obsługa zaplecza.
- **Integracje kontaktowe** — m.in. linkowanie WhatsApp i webhook powiadomień.
- **Nowoczesny UI** — komponenty Radix / Shadcn + animacje (`motion`).
- **SEO i metadata** — przygotowane metadata, `robots.ts` i `sitemap.ts`.

---

## Stack technologiczny

### Frontend

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- **Radix UI + shadcn/ui**

### Backend / Integracje

- **Supabase** (`@supabase/supabase-js`, `@supabase/ssr`)
- **Webhook notifications** (moduł `modules/notification`)
- **Vercel Analytics**

---

## Struktura projektu

```txt
app/                # routing i strony (App Router)
components/         # UI i sekcje (atoms/molecules/organisms + feature folders)
lib/                # logika domenowa, API helpers, supabase, metadata
modules/            # większe moduły funkcjonalne (contact, analytics, notification)
hooks/              # custom hooks
context/            # context providers
constants/          # stałe konfiguracyjne i treści
public/             # assety statyczne (obrazy, ikony)
scripts/            # SQL i skrypty pomocnicze
```

---

## Wymagania

- **Node.js 20+**
- **pnpm** (zalecane; repo posiada `pnpm-lock.yaml`)

---

## Szybki start

1. **Sklonuj repozytorium**

   ```bash
   git clone https://github.com/potocki92/mpe-electrician-website.git
   cd mpe-electrician-website
   ```

2. **Zainstaluj zależności**

   ```bash
   pnpm install
   ```

3. **Skonfiguruj `.env.local`**

   ```bash
   cp .env.example .env.local
   ```

   Jeśli nie masz pliku `.env.example`, utwórz ręcznie `.env.local` według sekcji poniżej.

4. **Uruchom projekt lokalnie**

   ```bash
   pnpm dev
   ```

5. Otwórz [http://localhost:3000](http://localhost:3000).

---

## Zmienne środowiskowe

Poniżej minimalny zestaw, który najczęściej będzie potrzebny:

```env
# Publiczne
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
NEXT_PUBLIC_CONTACT_TELEPHONE_NUMBER=48123456789
NEXT_PUBLIC_CONTACT_EMAIL=kontakt@twojadomena.pl
NEXT_PUBLIC_ADMIN_EMAIL=admin@twojadomena.pl

# Analityka (opcjonalne) — ładowane dopiero po zgodzie RODO.
# Ustaw GTM_ID (Google Tag Manager) LUB GA_ID (bezpośrednio GA4).
NEXT_PUBLIC_GTM_ID=
NEXT_PUBLIC_GA_ID=

# Serwerowe (nie publikować)
SUPABASE_SERVICE_ROLE_KEY=...
NOTIFICATION_WEBHOOK_URL=...
```

> Uwaga: wartości `NEXT_PUBLIC_*` są dostępne po stronie klienta.

---

## Skrypty

- `pnpm dev` — uruchamia środowisko developerskie.
- `pnpm build` — buduje wersję produkcyjną.
- `pnpm start` — uruchamia zbudowaną aplikację.
- `pnpm lint` — uruchamia ESLint.

Możesz używać `npm run ...`, ale domyślnie repo jest skonfigurowane pod `pnpm`.

---

## Baza danych (Supabase)

W katalogu `scripts/` znajdują się przykładowe migracje SQL:

- `001-create-leads-table.sql`
- `002-add-photo-url-column.sql`

Uruchom je w panelu Supabase SQL Editor lub przez własny workflow migracji.

---

## Deploy

Rekomendowany: **Vercel**.

Szybka ścieżka:

1. Import repozytorium do Vercel.
2. Ustaw zmienne środowiskowe (te same co w `.env.local`, z odpowiednimi wartościami produkcyjnymi).
3. Wykonaj deploy.

---

## Autor

Projekt stworzony przez **potocki92**.

<div align="center">
  <sub>Built with ⚡ using Next.js, TypeScript i Vercel.</sub>
</div>
