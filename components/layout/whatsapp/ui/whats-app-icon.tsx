"use client";

import { MessageCircle } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Komponent `WhatsAppIcon`.
 *
 * Wizualna ikona używana w przycisku WhatsApp.
 *
 * @param className - Opcjonalne klasy CSS rozszerzające bazowe stylowanie.
 * @returns Element JSX reprezentujący ikonę WhatsApp.
 */
export const WhatsAppIcon = ({ className }: { className?: string }) => (
  <MessageCircle className={cn("w-6 h-6", className)} />
);
