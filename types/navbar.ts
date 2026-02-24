import { MouseEventHandler } from "react";

export type NavigationVariants = "desktop" | "mobile";

/**
 * Kontrakt pojedynczego linku używanego przez moduł `layout/navbar`.
 */
export interface NavbarLinkProps {
  href: string;
  label: string;
  variant?: NavigationVariants;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  isActive?: boolean;
}
