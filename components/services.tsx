import { Cable, Lightbulb, RefreshCw, Wrench, Zap, Settings } from "lucide-react";

const services = [
  {
    icon: Cable,
    title: "Układanie przewodów",
    description:
      "Profesjonalne prowadzenie instalacji elektrycznych zgodnie z normami EU. Standard niemiecki w każdym detalu.",
  },
  {
    icon: Lightbulb,
    title: "Montaż osprzętu",
    description:
      "Precyzyjny montaż gniazdek, włączników i lamp. Estetyka i funkcjonalność na najwyższym poziomie.",
  },
  {
    icon: Zap,
    title: "Instalacje od podstaw",
    description:
      "Kompleksowe wykonanie instalacji elektrycznej w nowych budynkach i lokalizacjach.",
  },
  {
    icon: RefreshCw,
    title: "Modernizacja instalacji",
    description:
      "Wymiana przestarzałych instalacji na nowoczesne i bezpieczne rozwiązania zgodne z aktualnymi normami.",
  },
  {
    icon: Wrench,
    title: "Wsparcie przy remontach",
    description:
      "Kompleksowa obsługa elektryczna podczas prac remontowych i wykończeniowych.",
  },
  {
    icon: Settings,
    title: "Rozbudowa instalacji",
    description:
      "Dodawanie nowych obwodów, gniazd i punktów świetlnych do istniejących instalacji.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Zakres <span className="text-primary">usług</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Oferuję szeroki zakres profesjonalnych usług elektrycznych dla
            klientów indywidualnych i firm.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative bg-background border border-border rounded-xl p-8 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
            >
              {/* Icon */}
              <div className="mb-6">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors duration-300">
                  <service.icon
                    className="w-7 h-7 text-primary"
                    strokeWidth={1.5}
                  />
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>

              {/* Hover accent */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/0 via-primary to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
