"use client";

import { Brand } from "@/components/molecules/brand";
import type { FooterBrandInfoProps } from "./types";

/**
 * FooterBrandInfo
 *
 * Organism displaying brand logo and description in footer.
 */
export const FooterBrandInfo = ({}: FooterBrandInfoProps) => (
  <div className="md:col-span-5 space-y-6">
    <Brand className="hidden md:flex" />
    <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
      Profesjonalne usługi elektryczne na Dolnym Śląsku. Gwarantujemy
      bezpieczeństwo i niemieckie standardy wykonania.
    </p>
  </div>
);