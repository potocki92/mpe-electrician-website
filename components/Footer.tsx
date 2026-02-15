"use client";

import { 
  FooterLayout,
  FooterBottomBar,
  FooterBrandInfo,
  FooterContactSection,
  FooterServicesSection,
} from "@/components/organisms/footer";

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
      contact={<FooterContactSection />}
      services={<FooterServicesSection />}
      bottomBar={<FooterBottomBar />}
    />
  );
}