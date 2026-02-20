"use client";

import { useState, MouseEvent } from "react";

import { useBreakpoint } from "@/hooks/useBreakpoint";
import { trackEvent } from "@/lib/analytics/client/event.client";


/**
 * Configuration options for useHeroCTA hook.
 */
interface UseHeroCTAOptions {
  /**
   * ID of the contact section element.
   * Used for smooth scrolling on desktop.
   * @default "contact"
   */
  contactId?: string;
}

/**
 * Custom hook responsible for handling Hero CTA behavior.
 *
 * Behavior:
 * - On desktop: smooth scrolls to contact section.
 * - On mobile: opens drawer instead.
 * - Tracks analytics event on every CTA click.
 *
 * Uses Tailwind-based breakpoint detection via `useBreakpoint`.
 *
 * @param options - Optional configuration for CTA behavior
 * @returns Object containing CTA state and handlers
 *
 * @example
 * const { handleCTA, drawerOpen, setDrawerOpen } = useHeroCTA();
 */
export const useHeroCTA = (options: UseHeroCTAOptions = {}) => {
  const { contactId = "contact" } = options;

  // Tailwind breakpoint: mobile = below md (768px)
  const isMobile = useBreakpoint("md", "down");

  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);

  /**
   * Handles CTA click interaction.
   *
   * - Sends analytics event
   * - Desktop → smooth scroll
   * - Mobile → open drawer
   */
  const handleCTA = (e: MouseEvent<HTMLElement>) => {
    trackEvent({
      event: "cta_click",
      ctaId: "hero_cta",
      page: typeof window !== "undefined" ? window.location.pathname : "",
      device: isMobile ? "mobile" : "desktop",
    });

    if (!isMobile) {
      e.preventDefault();
      setDrawerOpen(false);

      const element = document.getElementById(contactId);

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    } else {
      setDrawerOpen(true);
    }
  };

  return {
    /**
     * Whether current viewport is considered mobile.
     */
    isMobile,

    /**
     * Drawer open state (used for mobile).
     */
    drawerOpen,

    /**
     * Setter for controlling drawer state externally.
     */
    setDrawerOpen,

    /**
     * Click handler for Hero CTA button.
     */
    handleCTA,
  };
};
