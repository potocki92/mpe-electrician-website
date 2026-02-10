"use client";

import Link from "next/link";

import { Brand } from "@/components/brand/molecules";

interface NavbarLogoProps {
  onClick: (e: React.MouseEvent) => void;
}
export const NavbarLogo = ({ onClick }: NavbarLogoProps) => {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="flex items-center gap-2 shrink-0"
      aria-label="Strona główna"
    >
      <Brand />
    </Link>
  );
};
