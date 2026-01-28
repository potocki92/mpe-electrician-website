"use client";
import { ContactForm } from "./ContactForm";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Section } from "../section";
import { ContactBackground } from "./ContactBackground";
import { CONTACT_CONTENT } from "../../constants/contact";

export const Contact = () => {
  const { isVisible, ref } = useScrollReveal(0.1);

  return (
    <Section ref={ref} id="contact" className="relative">
      <ContactBackground />
      <Section.Header>
        <Section.Badge>{CONTACT_CONTENT.badge}</Section.Badge>
        <Section.Title highlightedWord={CONTACT_CONTENT.highlightedWord}>
          {CONTACT_CONTENT.title}
        </Section.Title>
        <Section.Description>{CONTACT_CONTENT.description}</Section.Description>
      </Section.Header>
      <Section.Body
        className={`w-full max-w-2xl mx-auto sm:px-6 lg:px-8 relative transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <ContactForm />
      </Section.Body>
    </Section>
  );
};
