import { MouseEventHandler } from "react";

import { NavigationVariants } from "./navbar_vatiants._type";

export interface NavbarLinkProps {
  href: string;
  label: string;
  variant?: NavigationVariants;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  isActive?: boolean;
}
