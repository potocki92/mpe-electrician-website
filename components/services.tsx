"use client";

import { useEffect, useRef, useState } from "react";
import { Plug, Cable, Settings, Lightbulb, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Plug,
    title: "Montaż osprzętu",
    subtitle: "gniazdka / łączniki",
    description:
      "Precyzyjny montaż gniazdek, włączników i innych elementów osprzętu elektrycznego. Estetyka i funkcjonalność na najwyższym poziomie.",
    color: "from-amber-500/20 to-yellow-500/20",
    formValue: "mounting",
  },
  {
    icon: Cable,
    title: "Układanie instalacji",
    subtitle: "od podstaw",
    description:
      "Profesjonalne prowadzenie instalacji elektrycznych w nowych budynkach. Zgodność z normami VDE i polskimi przepisami.",
    color: "from-orange-500/20 to-amber-500/20",
    formValue: "installation",
  },
  {
    icon: Settings,
    title: "Modernizacja rozdzielni",
    subtitle: "bezpieczniki / zabezpieczenia",
    description:
      "Wymiana starych rozdzielni na nowoczesne, bezpieczne rozwiązania z odpowiednimi zabezpieczeniami.",
    color: "from-yellow-500/20 to-lime-500/20",
    formValue: "switchboard",
  },
  {
    icon: Lightbulb,
    title: "Oświetlenie LED",
    subtitle: "nowoczesne rozwiązania",
    description:
      "Montaż energooszczędnego oświetlenia LED, taśm LED, oraz inteligentnych systemów sterowania światłem.",
    color: "from-lime-500/20 to-emerald-500/20",
    formValue: "led",
  },
];

// Custom event for service selection
export const selectServiceEvent = new CustomEvent("selectService", {
  detail: { serviceValue: "" },
});
export function Services() {
  const [visibleItems, setVisibleItems] = useState<boolean[]>(
    new Array(services.length).fill(false),
  );
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          services.forEach((_, index) => {
            setTimeout(() => {
              setVisibleItems((prev) => {
                const newState = [...prev];
                newState[index] = true;
                return newState;
              });
            }, index * 100);
          });
        }
      },
      { threshold: 0.1 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };
  const selectService = (formValue: string, title: string) => {
    // Dispatch custom event with the service value
    window.dispatchEvent(
      new CustomEvent("selectService", {
        detail: { serviceValue: formValue, serviceTitle: title },
      }),
    );

    // Scroll to contact section
    setTimeout(() => {
      document
        .getElementById("contact")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };
  return (
    <section ref={sectionRef} id="services" className="py-24 bg-card relative">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(251,191,36,0.15) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-sm text-primary font-medium mb-4">
            Oferta
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Zakres <span className="text-primary">usług</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Kompleksowe usługi elektryczne dla klientów indywidualnych i firm.
            Każde zlecenie traktuję z pełnym zaangażowaniem.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => selectService(service.formValue, service.title)}
              className={`relative group cursor-pointer transition-all duration-500 ${
                visibleItems[index]
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              {/* Card with glassmorphism */}
              <div
                className={`relative h-full bg-background/50 backdrop-blur-xl border rounded-2xl p-8 transition-all duration-300 overflow-hidden ${
                  hoveredIndex === index
                    ? "border-primary/50 shadow-2xl shadow-primary/10 scale-[1.02]"
                    : "border-border/50"
                }`}
              >
                {/* Gradient background on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />

                {/* Content */}
                <div className="relative">
                  {/* Icon */}
                  <div className="mb-6 flex items-start justify-between">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-xl border border-primary/20 group-hover:bg-primary/20 group-hover:border-primary/40 transition-all duration-300">
                      <service.icon
                        className="w-7 h-7 text-primary"
                        strokeWidth={1.5}
                      />
                    </div>
                    <ArrowRight
                      className={`w-5 h-5 text-primary transition-all duration-300 ${
                        hoveredIndex === index
                          ? "opacity-100 translate-x-0"
                          : "opacity-0 -translate-x-2"
                      }`}
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold text-foreground mb-1">
                    {service.title}
                  </h3>
                  <p className="text-sm text-primary mb-3">
                    {service.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
