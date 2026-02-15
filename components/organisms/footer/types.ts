import type { ReactNode } from "react";

/**
 * Props for FooterLayout organism
 */
export interface FooterLayoutProps {
  /**
   * Brand section (logo + description)
   */
  brand: ReactNode;

  /**
   * Contact section (phone, email, location)
   */
  contact: ReactNode;

  /**
   * Services section (list of services)
   */
  services: ReactNode;

  /**
   * Bottom bar (copyright + admin link)
   */
  bottomBar: ReactNode;
}
/**
 * Props for FooterBottomBar organism
 */
export interface FooterBottomBarProps {}

/**
 * Props for FooterBrandInfo organism
 */
export interface FooterBrandInfoProps {}

/**
 * Props for FooterContactSection organism
 */
export interface FooterContactSectionProps {}

/**
 * Props for FooterServicesSection organism
 */
export interface FooterServicesSectionProps {}