"use client";

import { ContactDrawer } from "@/components/organisms/dialog/ContactDrawer";

import { useHeroCTA } from "./hooks/useHeroCTA";
import { HeroCtaProps } from "./types";
import { HeroButton, HeroSubLabel } from "./ui";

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
      <ContactDrawer open={drawerOpen} onOpenChange={setDrawerOpen}>
        <HeroButton label={label} onClick={handleCTA} />
      </ContactDrawer>
      <HeroSubLabel text={subLabel} />
    </div>
  );
};