"use client";

import { useRef, useEffect, useState } from "react";
import { ContactForm } from "./ContactForm";

export function ContactSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-24 bg-card relative overflow-hidden"
    >
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div
        className={`max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 relative transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-sm text-primary font-medium mb-4">
            Rezerwacja
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter">
            Zarezerwuj <span className="text-primary">Termin</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Wypełnij formularz, a skontaktuję się z Tobą w ciągu 24 godzin.
          </p>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
