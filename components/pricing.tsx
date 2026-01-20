"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Star, Zap, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const pricingPlans = [
  {
    name: "Podstawowa",
    subtitle: "Drobne prace",
    price: "od 150",
    icon: Zap, // Używamy komponentu ikony
    description: "Idealna dla pojedynczych, prostych zleceń",
    features: [
      "Montaż do 5 gniazdek/łączników",
      "Wymiana osprzętu",
      "Drobne naprawy",
      "Diagnostyka usterek",
    ],
    popular: false,
  },
  {
    name: "Standard",
    subtitle: "Najpopularniejszy",
    price: "od 500",
    icon: Star,
    description: "Kompleksowa obsługa dla większości projektów",
    features: [
      "Wszystko z pakietu Podstawowa",
      "Układanie instalacji",
      "Modernizacja rozdzielni",
      "Montaż oświetlenia LED",
      "Gwarancja 24 miesiące",
    ],
    popular: true,
  },
  {
    name: "Premium",
    subtitle: "Pełna obsługa",
    price: "Wycena",
    icon: Crown,
    description: "Dedykowane rozwiązania dla dużych projektów",
    features: [
      "Wszystko z pakietu Standard",
      "Instalacje od podstaw",
      "Inteligentny dom (smart home)",
      "Priorytetowa obsługa",
      "Bezpłatna konsultacja",
      "Gwarancja 36 miesięcy",
    ],
    popular: false,
  },
];

export function Pricing() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 },
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="py-24 bg-background relative overflow-hidden"
    >
      {/* Tła dekoracyjne */}
      <div
        className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-sm text-primary font-medium mb-4">
            Cennik
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Przejrzyste <span className="text-primary">ceny</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Oferuję transparentne warunki bez ukrytych kosztów. Ostateczna cena
            zawsze ustalana jest indywidualnie po wycenie.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {pricingPlans.map((plan, index) => {
            const Icon = plan.icon; // Przypisanie ikony do stałej (z dużej litery)

            return (
              <div
                key={plan.name}
                className={`relative transition-all duration-700 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <span className="bg-primary text-primary-foreground text-xs font-semibold px-4 py-1.5 rounded-full">
                      Najpopularniejszy
                    </span>
                  </div>
                )}

                <div
                  className={`relative h-full rounded-2xl p-6 lg:p-8 transition-all duration-300 flex flex-col ${
                    plan.popular
                      ? "bg-gradient-to-b from-primary/10 to-primary/5 border-2 border-primary/50 shadow-xl shadow-primary/10"
                      : "bg-card/50 backdrop-blur-xl border border-border/50 hover:border-primary/30"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`p-2 rounded-xl ${
                        plan.popular
                          ? "bg-primary/20 border border-primary/30 text-primary"
                          : "bg-secondary border border-border text-muted-foreground"
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {plan.name}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {plan.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <span className="text-3xl lg:text-4xl font-bold text-foreground">
                      {plan.price}
                    </span>
                    {plan.price.includes("od") || !isNaN(Number(plan.price)) ? (
                      <span className="text-muted-foreground ml-1">zł</span>
                    ) : null}
                  </div>

                  <p className="text-sm text-muted-foreground mb-6">
                    {plan.description}
                  </p>

                  <ul className="space-y-3 mb-8 flex-grow">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check
                          className={`w-5 h-5 shrink-0 mt-0.5 ${
                            plan.popular ? "text-primary" : "text-primary/60"
                          }`}
                        />
                        <span className="text-sm text-foreground">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    onClick={scrollToContact}
                    variant={plan.popular ? "default" : "secondary"}
                    className="w-full"
                  >
                    Zapytaj o wycenę
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-12">
          Wszystkie ceny są orientacyjne. Dokładna wycena po bezpłatnej
          konsultacji.
        </p>
      </div>
    </section>
  );
}
