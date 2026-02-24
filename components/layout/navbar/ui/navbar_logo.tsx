"use client";

import Link from "next/link";
import type { MouseEventHandler } from "react";

import { Brand } from "@/components/layout/brand";

interface NavbarLogoProps {
  onClick: MouseEventHandler<Element>;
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
