"use client";

import { useEffect, useRef, useState } from "react";
import { Shield, Sparkles, Award } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Precyzja VDE",
    description:
      "Praca zgodna z najsurowszymi niemieckimi normami bezpieczeństwa. Każda instalacja wykonana z dbałością o szczegóły.",
  },
  {
    icon: Sparkles,
    title: "Czysty Montaż",
    description:
      "Na każdej pracy używam odkurzacza przemysłowego. Zostawiam miejsce czyste, jakby nikogo nie było.",
  },
  {
    icon: Award,
    title: "Solidność",
    description:
      "2 lata doświadczenia w Niemczech na profesjonalnych projektach. Europejskie standardy pracy.",
  },
];

export function FeaturesGrid() {
  const [visibleItems, setVisibleItems] = useState<boolean[]>([false, false, false]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          features.forEach((_, index) => {
            setTimeout(() => {
              setVisibleItems((prev) => {
                const newState = [...prev];
                newState[index] = true;
                return newState;
              });
            }, index * 150);
          });
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-24 bg-background relative overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-sm text-primary font-medium mb-4">
            Dlaczego MPE?
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Niemiecki <span className="text-primary">standard</span> pracy
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Każda instalacja wykonana z precyzją i dbałością o bezpieczeństwo,
            którą wyniosłem z pracy w Niemczech.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`relative group transition-all duration-500 ${
                visibleItems[index]
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              {/* Glassmorphism card */}
              <div className="h-full bg-card/50 backdrop-blur-xl border border-border/50 rounded-2xl p-8 transition-all duration-300 hover:bg-card/70 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5">
                {/* Icon */}
                <div className="mb-6 relative">
                  <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-xl border border-primary/20 group-hover:border-primary/40 transition-colors">
                    <feature.icon
                      className="w-8 h-8 text-primary"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
