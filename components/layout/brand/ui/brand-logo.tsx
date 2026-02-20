"use client";

import { motion } from "motion/react";
import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * BrandLogo Component
 *
 * Animated brand logo used across the application (e.g. navbar, footer).
 *
 * Features:
 * - Displays company logo image using optimized `next/image`.
 * - Subtle hover animation using `motion` (scale effect).
 * - Accepts optional `className` for layout customization.
 * - Fully compatible with Tailwind utility classes.
 *
 * Animation details:
 * - On hover: scales to 1.05
 * - Uses spring transition (stiffness: 250, damping: 20)
 *
 * Example usage:
 * ```tsx
 * <BrandLogo className="h-10 w-10" />
 * ```
 *
 * @param className - Optional Tailwind/utility classes for layout control
 * @returns JSX element representing the animated brand logo
 */
export const BrandLogo = ({ className }: { className?: string }) => (
  <motion.div
    className={cn("relative flex items-center justify-center", className)}
    whileHover={{ scale: 1.05 }}
    transition={{ type: "spring", stiffness: 250, damping: 20 }}
  >
    <Image
      src="/images/brand.png"
      alt="MPE Instalacje elektryczne Logo"
      width={32}
      height={32}
      className="shrink-0"
    />
  </motion.div>
);