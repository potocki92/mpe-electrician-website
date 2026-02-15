"use client";

import { FooterBottomBar } from "./footer-bottom-bar";
import { FooterBrandInfo } from "./footer-brand-info";
import { FooterContactSection } from "./footer-contact-section";
import { FooterLayout } from "./footer-layout";
import { FooterServicesSection } from "./footer-service-section";

/**
 * Footer
 *
 * Final footer component.
 * Page-level composition that assembles all footer sections:
 * - Brand info
 * - Contact section
 * - Services section
 * - Bottom bar
 *
 * Uses FooterLayout as organism wrapper.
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
  )
};