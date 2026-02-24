"use client";

import { FooterBottomBar } from "./footer-bottom-bar";
import { FooterBrandInfo } from "./footer-brand-info";
import { FooterContactSection } from "./footer-contact-section";
import { FooterLayout } from "./footer-layout";
import { FooterServicesSection } from "./footer-service-section";
import { FooterAdminLink } from "./subcomponents/footer-admin-link";
import { ContactItem } from "./subcomponents/footer-contact-item";
import { FooterListItem } from "./subcomponents/footer-list-item";
import { FooterSection } from "./subcomponents/footer-section";

/**
 * Komponent `Footer`.
 *
 * Komponent wysokiego poziomu, który składa kompletną stopkę strony
 * z sekcji marki, kontaktu, usług oraz dolnego paska informacyjnego.
 *
 * Dodatkowo udostępnia composable API:
 * - `Footer.Layout`
 * - `Footer.BrandInfo`
 * - `Footer.ContactSection`
 * - `Footer.ServicesSection`
 * - `Footer.BottomBar`
 * - `Footer.Section`
 * - `Footer.ListItem`
 * - `Footer.ContactItem`
 * - `Footer.AdminLink`
 */
const FooterRoot = () => {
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

export const Footer = Object.assign(FooterRoot, {
  Layout: FooterLayout,
  BrandInfo: FooterBrandInfo,
  ContactSection: FooterContactSection,
  ServicesSection: FooterServicesSection,
  BottomBar: FooterBottomBar,
  Section: FooterSection,
  ListItem: FooterListItem,
  ContactItem,
  AdminLink: FooterAdminLink,
});
