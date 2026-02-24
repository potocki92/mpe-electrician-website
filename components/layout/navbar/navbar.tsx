"use client";

import { NavbarProvider } from "@/components/layout/navbar/context/navbar_context";

import { NavbarLayout } from "./navbar_layout";

/**
 * Publiczny komponent nawigacji osadzający provider stanu menu mobilnego.
 */
export const Navbar = () => {
  return (
    <NavbarProvider>
      <NavbarLayout />
    </NavbarProvider>
  );
};
