"use client";

import { useContext } from "react";

import { NavbarContext } from "@/context/NavbarContext";

/**
 * Umożliwia dostęp do `NavbarContext` z walidacją użycia wewnątrz providera.
 */
export const useNavbar = () => {
  const context = useContext(NavbarContext);
  if (!context) throw new Error("useNavbar must be used within NavbarProvider");
  return context;
};
