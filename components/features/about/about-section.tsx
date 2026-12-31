"use client";

import { Section } from "@/components/layout/section";
import { useScrollReveal } from "@/hooks/scroll/useScrollReveal";

import { ScrollLight } from "./ScrollLight";
import { AboutCard } from "./about-card";
import { ABOUT_CONTENT } from "./constants/about";

export const AboutSection = () => {
  const { isVisible, ref } = useScrollReveal(0.1);

  return (
    <Section ref={ref} id="about">
      <Section.Header>
        <ScrollLight>
          <Section.Badge>{ABOUT_CONTENT.header.badge}</Section.Badge>
        </ScrollLight>
        <Section.Title highlightedWord={ABOUT_CONTENT.header.highlightedWord}>
          {ABOUT_CONTENT.header.title}
        </Section.Title>
        <Section.Description>
          {ABOUT_CONTENT.header.description}
        </Section.Description>
      </Section.Header>

      <Section.Body className="max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {ABOUT_CONTENT.items.map((feature, index) => (
          <AboutCard
            key={feature.title}
            index={index}
            isVisible={isVisible}
            {...feature}
          />
        ))}
      </Section.Body>
    </Section>
  );
};
