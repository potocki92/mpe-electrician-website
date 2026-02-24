"use client";

import { NavbarProvider } from "@/components/layout/navbar/context/navbar_context";
import { NavbarLogo } from "@/components/layout/navbar/ui";

import { NavbarContactButton } from "./navbar_contact_button";
import { NavbarDesktopList } from "./navbar_desktop_list";
import { NavbarLayout } from "./navbar_layout";
import { NavbarMenuToggle } from "./navbar_menu_toggle";
import { NavbarMobileDrawer } from "./navbar_mobile_drawer";
import { NavbarMobileLink } from "./navbar_mobile_link";

/**
 * Publiczny komponent nawigacji osadzający provider stanu menu mobilnego.
 *
 * Udostępnia także composable API do manualnego składania:
 * `Navbar.Provider`, `Navbar.Layout`, `Navbar.Logo`, `Navbar.DesktopList`,
 * `Navbar.MobileDrawer`, `Navbar.MobileLink`, `Navbar.MenuToggle`, `Navbar.ContactButton`.
 */
const NavbarRoot = () => {
  return (
    <NavbarProvider>
      <NavbarLayout />
    </NavbarProvider>
  );
};

export const Navbar = Object.assign(NavbarRoot, {
  Provider: NavbarProvider,
  Layout: NavbarLayout,
  Logo: NavbarLogo,
  DesktopList: NavbarDesktopList,
  MobileDrawer: NavbarMobileDrawer,
  MobileLink: NavbarMobileLink,
  MenuToggle: NavbarMenuToggle,
  ContactButton: NavbarContactButton,
});
