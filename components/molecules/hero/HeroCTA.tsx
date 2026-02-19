"use client";

import { HeroSubLabel, HeroButton } from "@/components/atoms/hero";
import { ContactDialog } from "@/components/organisms/dialog/ContactDialog";
import { useHeroCTA } from "@/hooks/useHeroCTA";

import { HeroCtaProps } from "./types";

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
    <div className="w-full sm:w-auto pt-4 flex flex-col items-center sm:items-start">
      <ContactDialog open={drawerOpen} onOpenChange={setDrawerOpen}>
        <HeroButton label={label} onClick={handleCTA} />
      </ContactDialog>
      <HeroSubLabel text={subLabel} />
    </div>
  );
};