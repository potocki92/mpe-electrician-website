"use client";

import { Lock } from "lucide-react";

import { FooterAdminLink } from "./subcomponents/footer-admin-link";

/**
 * FooterCopy Component
 *
 * Displays the copyright information in the footer.
 *
 * Features:
 * - Shows the current year dynamically.
 * - Uses muted text and responsive alignment (center on small screens, left on larger screens).
 *
 * @returns JSX element representing the copyright text
 */
const FooterCopy = () => {
  const currentYear = new Date().getFullYear();
  return (
    <p className="text-xs text-muted-foreground text-center sm:text-left">
      &copy; {currentYear} <strong>MPE Electrician</strong>. All rights
      reserved.
    </p>
  );
};

/**
 * FooterAdmin Component
 *
 * Renders the admin panel link with a lock icon.
 *
 * Features:
 * - Displays a small lock icon next to the "Admin Panel" link.
 * - Uses the reusable FooterAdminLink component for navigation.
 *
 * @returns JSX element representing the admin panel link
 */
const FooterAdmin = () => (
  <div className="flex items-center gap-2">
    <Lock className="h-3 w-3 text-muted-foreground/40" />
    <FooterAdminLink href="/admin">Admin Panel</FooterAdminLink>
  </div>
);

/**
 * FooterBottomBar Component
 *
 * Bottom section of the footer containing:
 * - Copyright information
 * - Admin panel link
 *
 * Features:
 * - Responsive layout: stacks vertically on small screens and horizontally on larger screens.
 * - Top border separation and spacing for clarity.
 *
 * Example usage:
 * ```tsx
 * <FooterBottomBar />
 * ```
 *
 * @returns JSX element representing the bottom bar of the footer
 */
export const FooterBottomBar = () => (
  <div className="border-t border-border mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
    <FooterCopy />
    <FooterAdmin />
  </div>
);
