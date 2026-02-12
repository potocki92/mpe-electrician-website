"use client";

import { ContactDrawer } from "@/components/organisms/drawer/ContactDrawer";
import { HeroButton } from "./HeroButton";
import { HeroSubLabel } from "./HeroSubLabel";
import { useHeroCTA } from "@/hooks/useHeroCTA";

interface HeroCtaProps {
  /** Main CTA label */
  label: string;
  /** Subtext displayed under the button */
  subLabel: string;
}

/**
 * Hero CTA molecule.
 *
 * Composes:
 * - HeroButton atom
 * - HeroSubLabel atom
 * - ContactDrawer integration
 * - Hero CTA logic via `useHeroCTA` hook
 *
 * @example
 * <HeroCta
 *   label="Skontaktuj się"
 *   subLabel="Darmowa wycena w 24h"
 * />
 */
export const HeroCta = ({ label, subLabel }: HeroCtaProps) => {
  const { drawerOpen, setDrawerOpen, handleCTA } = useHeroCTA();

  return (
    <div className="w-full sm:w-auto pt-2">
      <ContactDrawer open={drawerOpen} onOpenChange={setDrawerOpen}>
        <HeroButton label={label} onClick={handleCTA} />
      </ContactDrawer>
      <HeroSubLabel text={subLabel} />
    </div>
  );
};