"use client";
import { NavbarLayout } from "@/components/navbar"
import { NavbarProvider } from "@/context/NavbarContext"

export const Navbar = () => {
    return (
        <NavbarProvider>
            <NavbarLayout/>
        </NavbarProvider>
    )
}