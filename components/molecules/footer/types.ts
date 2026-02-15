import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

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