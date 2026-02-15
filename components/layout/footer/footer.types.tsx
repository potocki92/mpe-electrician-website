import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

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

/**
 * Props for FooterContactItem molecule
 */
export interface FooterContactItemProps {
  href: string;
  icon: LucideIcon;
  children: ReactNode;
}

/**
 * Props for FooterSection molecule
 */
export interface FooterSectionProps {
  title: string;
  children: ReactNode;
}

/**
 * Props for FooterServicesList molecule
 */
export interface FooterServicesListProps {
  services: string[];
}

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
};