"use client";

import { FooterBottomBar } from "./footer-bottom-bar";
import { FooterBrandInfo } from "./footer-brand-info";
import { FooterContactSection } from "./footer-contact-section";
import { FooterLayout } from "./footer-layout";
import { FooterServicesSection } from "./footer-service-section";

/**
 * Komponent `Footer`.
 *
 * Komponent wysokiego poziomu, który składa kompletną stopkę strony
 * z sekcji marki, kontaktu, usług oraz dolnego paska informacyjnego.
 *
 * Funkcje:
 * - renderuje sekcję marki (`FooterBrandInfo`),
 * - renderuje sekcję kontaktową (`FooterContactSection`),
 * - renderuje sekcję usług (`FooterServicesSection`),
 * - renderuje dolny pasek z informacjami (`FooterBottomBar`),
 * - korzysta z responsywnego układu `FooterLayout`.
 *
 * Przykład użycia:
 * ```tsx
 * <Footer />
 * ```
 *
 * @returns Element JSX reprezentujący kompletną stopkę strony.
 */
export const Footer = () => {
  return (
    <FooterLayout
      brand={<FooterBrandInfo />}
      content={
        <>
          <FooterContactSection />
          <FooterServicesSection />
        </>
      }
      bottomBar={<FooterBottomBar />}
    />
  );
};
