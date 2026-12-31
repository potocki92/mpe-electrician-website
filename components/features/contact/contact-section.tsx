"use client";

import { useState } from "react";

import { MultiStepContactForm } from "@/components/features/contact/contact_form";
import { Section } from "@/components/layout/section";
import { ContactDrawer } from "@/components/layout/dialog";
import { UniversalButton } from "@/components/UniversalButton";
import { useIsMobile } from "@/hooks/useIsMobile";
import { useScrollReveal } from "@/hooks/scroll/useScrollReveal";

import { CONTACT_CONTENT } from "./constants/contact";
import { ContactBackground } from "./ui";

/**
 * Renders the contact section displayed on the homepage.
 *
 * - Desktop: pełny formularz inline (cel płynnego scrolla z Hero CTA).
 * - Mobile: przycisk otwierający formularz w bottom-sheet drawerze
 *   (swipe-to-dismiss), co lepiej radzi sobie z klawiaturą systemową.
 */
export const ContactSection = () => {
  const { isVisible, ref } = useScrollReveal(0.1);
  const isMobile = useIsMobile();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <Section ref={ref} id="contact" className="relative">
      <ContactBackground />
      <Section.Header>
        <Section.Badge><span data-led-end="">{CONTACT_CONTENT.badge}</span></Section.Badge>
        <Section.Title highlightedWord={CONTACT_CONTENT.highlightedWord}>
          {CONTACT_CONTENT.title}
        </Section.Title>
        <Section.Description>{CONTACT_CONTENT.description}</Section.Description>
      </Section.Header>
      <Section.Body
        className={`w-full max-w-2xl mx-auto lg:px-8 relative transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        {isMobile ? (
          <div className="mb-16">
            <ContactDrawer open={drawerOpen} onOpenChange={setDrawerOpen}>
              <UniversalButton fullWidth>
                Zapytaj o termin i wycenę
              </UniversalButton>
            </ContactDrawer>
          </div>
        ) : (
          <MultiStepContactForm contactFormClass="md:border-0 border rounded-3xl mb-16" />
        )}
      </Section.Body>
    </Section>
  );
};


