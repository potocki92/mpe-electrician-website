"use client";

import { NavbarLink } from "@/components/navbar/atoms";
import { useNavbarActions } from "@/hooks/navbar/useNavbarActions";
import { NavbarLinkProps } from "@/types/types";

export const NavbarMobileLink = ({
  href,
  label,
  variant = "mobile",
}: NavbarLinkProps) => {
  const { handleSmoothScroll } = useNavbarActions();

  return (
    <NavbarLink
      href={href}
      label={label}
      variant={variant}
      onClick={handleSmoothScroll(href)}
    />
  );
};
