"use client";

import { Brand } from "@/components/brand/molecules/Brand";
interface NavbarLogoProps {
  onClick: (e: React.MouseEvent) => void;
}
export const NavbarLogo = ({ onClick }: NavbarLogoProps) => {
  return (
    <a
      href="/"
      onClick={onClick}
      className="flex items-center gap-2 shrink-0"
      aria-label="Strona główna"
    >
      <Brand />
    </a>
  );
};
