"use client";

import { FooterBottomBar } from "./footer-bottom-bar";
import { FooterBrandInfo } from "./footer-brand-info";
import { FooterContactSection } from "./footer-contact-section";
import { FooterLayout } from "./footer-layout";
import { FooterServicesSection } from "./footer-service-section";

/**
 * Footer Component
 *
 * Page-level footer that assembles all footer sections into a single layout.
 *
 * Features:
 * - Brand section with logo and description (`FooterBrandInfo`).
 * - Contact section with phone, email, and location (`FooterContactSection`).
 * - Services section listing offered services (`FooterServicesSection`).
 * - Bottom bar with copyright info and admin panel link (`FooterBottomBar`).
 * - Fully responsive layout via `FooterLayout`.
 *
 * Example usage:
 * ```tsx
 * <Footer />
 * ```
 *
 * @returns JSX element representing the full page footer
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
