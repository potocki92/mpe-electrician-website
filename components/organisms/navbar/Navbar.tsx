"use client";

import { NavbarProvider } from "@/context/NavbarContext";

import { NavbarLayout } from "./NavbarLayout";

export const Navbar = () => {
    return (
        <NavbarProvider>
            <NavbarLayout/>
        </NavbarProvider>
    )
}