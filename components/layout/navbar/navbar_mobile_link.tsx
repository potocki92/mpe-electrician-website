"use client";

import { useNavbarActions } from "@/components/layout/navbar/hooks/useNavbarActions";
import { NavbarLink } from "@/components/layout/navbar/ui";
import { NavbarLinkProps } from "@/types/navbar";

export const NavbarMobileLink = ({
  href,
  label,
  variant = "mobile",
  isActive,
}: NavbarLinkProps) => {
  const { handleSmoothScroll } = useNavbarActions();

  return (
    <NavbarLink
      href={href}
      label={label}
      variant={variant}
      isActive={isActive}
      onClick={handleSmoothScroll(href)}
    />
  );
};
