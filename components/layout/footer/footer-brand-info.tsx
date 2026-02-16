"use client";

import { Brand } from "@/components/molecules/brand";

/**
 * FooterBrandInfo Component
 *
 * Displays the brand section in the footer.
 *
 * Features:
 * - Shows the company logo (hidden on small screens, visible on medium and larger screens).
 * - Displays a descriptive paragraph about the brand.
 * - Uses consistent typography, spacing, and max width for readability.
 *
 * Example usage:
 * ```tsx
 * <FooterBrandInfo />
 * ```
 *
 * @returns JSX element representing the brand section in the footer
 */
export const FooterBrandInfo = () => (
  <div className="space-y-6">
    <Brand className="hidden md:flex" />
    <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
      Profesjonalne usługi elektryczne na Dolnym Śląsku. Gwarantujemy
      bezpieczeństwo i niemieckie standardy wykonania.
    </p>
  </div>
);