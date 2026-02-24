## Subkomponenty Footer

Ten katalog zawiera reużywalne molekuły wykorzystywane przez główny system stopki (`components/layout/footer`).
Subkomponenty zostały zaprojektowane tak, aby zapewnić spójny wygląd, prostą rozbudowę i czytelny podział odpowiedzialności.

## Spis treści
- [Przegląd](#przegląd)
- [Struktura](#struktura)
- [Opis komponentów](#opis-komponentów)
  - [FooterSection](#footersection)
  - [FooterListItem](#footerlistitem)
  - [ContactItem](#contactitem)
  - [FooterAdminLink](#footeradminlink)
- [Dobre praktyki](#dobre-praktyki)

## Przegląd

Subkomponenty pełnią rolę warstwy UI o niskim poziomie złożoności:

- `FooterSection` odpowiada za semantyczny podział sekcji,
- `FooterListItem` standaryzuje prezentację elementów list,
- `ContactItem` obsługuje elementy kontaktowe (linkowane i statyczne),
- `FooterAdminLink` dostarcza spójny link dla panelu administracyjnego.

Dzięki temu logika w komponentach wyższego poziomu (`FooterContactSection`, `FooterServicesSection`, `FooterBottomBar`) pozostaje czysta i łatwa do utrzymania.

## Struktura

```text
subcomponents/
├─ footer-section.tsx       # Kontener sekcji z tytułem
├─ footer-list-item.tsx     # Stylowany element listy
├─ footer-contact-item.tsx  # Element kontaktowy z ikoną i opcjonalnym linkiem
├─ footer-admin-link.tsx    # Link administracyjny oparty o next/link
└─ README.md                # Ten dokument
```

## Opis komponentów

### FooterSection

- **Cel**: renderowanie nagłówka sekcji i jej zawartości.
- **Props**:
  - `title: string`
  - `children: ReactNode`

### FooterListItem

- **Cel**: jednolita prezentacja pojedynczych elementów listy usług/linków.
- **Props**:
  - `children: ReactNode`

### ContactItem

- **Cel**: prezentacja kontaktu z ikoną i automatycznym formatowaniem `href`.
- **Props**:
  - `href?: string`
  - `icon: LucideIcon`
  - `children: ReactNode`

### FooterAdminLink

- **Cel**: renderowanie stylowanego linku do panelu administracyjnego.
- **Props**:
  - `href: string`
  - `children: ReactNode`

## Dobre praktyki

- Trzymaj subkomponenty możliwie małe i bez logiki biznesowej.
- Dodając nowy element, zachowaj nazewnictwo spójne z istniejącymi plikami (`footer-*`).
- Utrzymuj pełną dokumentację JSDoc przy komponentach i interfejsach.
- Rozszerzenia najpierw dodawaj w warstwie typów (`footer.types.tsx`), a dopiero potem w implementacji.
