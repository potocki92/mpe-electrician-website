"use client";

import { useNavbar } from "@/hooks/useNavbar";
import { Avatar } from "../avatar";

export const NavbarLogo = () => {
  const { closeMobileMenu } = useNavbar();

  return (
    <button
      onClick={() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        closeMobileMenu();
      }}
      className="flex items-center gap-2 sm:gap-3 group shrink-0"
    >
      <Avatar />
    </button>
  );
};
