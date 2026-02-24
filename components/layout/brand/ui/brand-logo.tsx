"use client";

import { motion } from "motion/react";
import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * Komponent `BrandLogo`.
 *
 * Animowane logo marki wykorzystywane w obszarach layoutu,
 * takich jak navbar czy stopka.
 *
 * @param className - Opcjonalne klasy CSS do kontroli wyglądu i układu.
 * @returns Element JSX reprezentujący logo marki z animacją hover.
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
