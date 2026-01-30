import { NavbarProvider } from "@/context/NavbarContext"
import { NavbarLayout } from "@/components/navbar"

export const Navbar = () => {
    return (
        <NavbarProvider>
            <NavbarLayout/>
        </NavbarProvider>
    )
}