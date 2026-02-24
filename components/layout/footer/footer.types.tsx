import { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Właściwości organizmu `FooterBottomBar`.
 *
 * Komponent nie przyjmuje obecnie żadnych parametrów.
 */
export interface FooterBottomBarProps {}

/**
 * Właściwości organizmu `FooterBrandInfo`.
 *
 * Komponent nie przyjmuje obecnie żadnych parametrów.
 */
export interface FooterBrandInfoProps {}

/**
 * Właściwości organizmu `FooterContactSection`.
 *
 * Komponent nie przyjmuje obecnie żadnych parametrów.
 */
export interface FooterContactSectionProps {}

/**
 * Właściwości organizmu `FooterServicesSection`.
 *
 * Komponent nie przyjmuje obecnie żadnych parametrów.
 */
export interface FooterServicesSectionProps {}

/**
 * Właściwości pojedynczego elementu listy w stopce.
 */
export interface FooterListItemProps {
  /** Zawartość elementu listy (tekst, ikona lub dowolny węzeł React). */
  children: ReactNode;
}

/**
 * Właściwości pojedynczego elementu kontaktowego w stopce.
 */
export interface FooterContactItemProps {
  /** Adres URL lub specjalny schemat odnośnika (np. `tel:` / `mailto:`). */
  href?: string;
  /** Komponent ikony z biblioteki `lucide-react`. */
  icon: LucideIcon;
  /** Tekst wyświetlany użytkownikowi lub dowolny węzeł React. */
  children: ReactNode;
}

/**
 * Właściwości pojedynczego linku administracyjnego w stopce.
 */
export interface FooterAdminLinkProps {
  /** Docelowy adres URL, do którego prowadzi link. */
  href: string;
  /** Treść linku (tekst lub inny węzeł React). */
  children: ReactNode;
}

/**
 * Właściwości molekuły `FooterSection`.
 */
export interface FooterSectionProps {
  /** Tytuł sekcji. */
  title: string;
  /** Zawartość sekcji (dowolny węzeł React). */
  children: ReactNode;
}

/**
 * Właściwości listy usług w stopce.
 */
export interface FooterServicesListProps {
  /** Lista nazw usług do wyświetlenia. */
  services: string[];
}

/**
 * Właściwości głównego organizmu `FooterLayout`.
 */
export interface FooterLayoutProps {
  /** Sekcja marki (logo + opis). */
  brand: ReactNode;

  /** Sekcja treści (kontakt, usługi itp.). */
  content: ReactNode;

  /** Dolny pasek (copyright + link administracyjny). */
  bottomBar: ReactNode;
}
