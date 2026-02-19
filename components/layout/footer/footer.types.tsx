import { LucideIcon } from "lucide-react";
import type { ComponentType, ReactNode } from "react";

/**
 * Props for the FooterBottomBar organism
 * 
 * This component currently does not accept any props.
 */
export interface FooterBottomBarProps {}

/**
 * Props for the FooterBrandInfo organism
 * 
 * This component currently does not accept any props.
 */
export interface FooterBrandInfoProps {}

/**
 * Props for the FooterContactSection organism
 * 
 * This component currently does not accept any props.
 */
export interface FooterContactSectionProps {}

/**
 * Props for the FooterServicesSection organism
 * 
 * This component currently does not accept any props.
 */
export interface FooterServicesSectionProps {}

/**
 * Props for a single footer list item
 */
export interface FooterListItemProps {
  /** Content of the list item (text, icon, or other React nodes) */
  children: ReactNode;
}

/**
 * Props for a single contact item in the footer
 */
export interface FooterContactItemProps {
  /** URL or special link (tel/mailto) */
  href?: string;
  /** Icon component from lucide-react */
  icon: LucideIcon;
  /** Display text or React nodes */
  children: ReactNode;
}

/**
 * Props for a single admin link in the footer
 */
export interface FooterAdminLinkProps {
  /** The destination URL the link should navigate to */
  href: string;
  /** Link text or React nodes */
  children: ReactNode;
}

/**
 * Props for the FooterSection molecule
 */
export interface FooterSectionProps {
  /** Section title */
  title: string;
  /** Section content (any React node) */
  children: ReactNode;
}

/**
 * Props for FooterServicesList molecule
 */
export interface FooterServicesListProps {
  /** List of service names to display */
  services: string[];
}

/**
 * Props for the main FooterLayout organism
 */
export interface FooterLayoutProps {
  /** Brand section (logo + description) */
  brand: ReactNode;

  /** Content section (contact info, services, etc.) */
  content: ReactNode;

  /** Bottom bar (copyright info + admin link) */
  bottomBar: ReactNode;
}
