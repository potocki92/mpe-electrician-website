"use client";

import { useEffect, useRef, useState } from "react";
import {
  Plug,
  Cable,
  Settings,
  Lightbulb,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { getServices } from "@/lib/supabase/services-queries";

// Interfejs zgodny z Twoją nową tabelą w Supabase
interface Service {
  id: string;
  title: string;
  description: string;
  price_display: string;
  is_active: boolean;
}

// Funkcja pomocnicza do przypisywania ikon na podstawie tytułu z bazy
const getIconForService = (title: string) => {
  const t = title.toLowerCase();
  if (t.includes("osprzęt") || t.includes("gniazdk")) return Plug;
  if (t.includes("instalac") || t.includes("kabl")) return Cable;
  if (t.includes("led") || t.includes("światł")) return Lightbulb;
  return Settings; // Ikona domyślna
};

// Gradienty dla kart (można też dodać kolumny w DB, ale tutaj dla prostoty)
const cardGradients = [
  "from-amber-500/20 to-yellow-500/20",
  "from-orange-500/20 to-amber-500/20",
  "from-yellow-500/20 to-lime-500/20",
  "from-lime-500/20 to-emerald-500/20",
];

export function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [visibleItems, setVisibleItems] = useState<boolean[]>([]);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const services = await getServices();

        setServices(services || []);
        setVisibleItems(new Array(services?.length || 0).fill(false));
      } catch (err) {
        console.error("Błąd pobierania usług:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchServices();
  }, []);

  // 2. Animacja pojawiania się (Intersection Observer)
  useEffect(() => {
    if (services.length === 0) return;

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

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [services]);

  const selectService = (title: string) => {
    window.dispatchEvent(
      new CustomEvent("selectService", {
        detail: { serviceValue: title.toLowerCase(), serviceTitle: title },
      }),
    );

    setTimeout(() => {
      document
        .getElementById("contact")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  if (isLoading) {
    return (
      <div className="py-24 flex justify-center items-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <section ref={sectionRef} id="services" className="py-24 bg-card relative">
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
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-sm text-primary font-medium mb-4">
            Oferta
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Zakres <span className="text-primary">usług</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Kompleksowe usługi elektryczne dla klientów indywidualnych i firm.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {services.map((service, index) => {
            const Icon = getIconForService(service.title);
            const gradient = cardGradients[index % cardGradients.length];

            return (
              <div
                key={service.id}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => selectService(service.title)}
                className={`relative group cursor-pointer transition-all duration-500 ${
                  visibleItems[index]
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
              >
                <div
                  className={`relative h-full bg-background/50 backdrop-blur-xl border rounded-2xl p-8 transition-all duration-300 overflow-hidden ${
                    hoveredIndex === index
                      ? "border-primary/50 shadow-2xl shadow-primary/10 scale-[1.02]"
                      : "border-border/50"
                  }`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />

                  <div className="relative">
                    <div className="mb-6 flex items-start justify-between">
                      <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-xl border border-primary/20 group-hover:bg-primary/20 group-hover:border-primary/40 transition-all duration-300">
                        <Icon
                          className="w-7 h-7 text-primary"
                          strokeWidth={1.5}
                        />
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-bold text-primary uppercase tracking-wider block mb-1">
                          Cena
                        </span>
                        <span className="text-sm font-semibold text-foreground bg-primary/10 px-2 py-1 rounded">
                          {service.price_display}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {service.title}
                    </h3>

                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {service.description}
                    </p>

                    <div className="mt-6 flex items-center text-primary text-sm font-medium">
                      Zamów usługę <ArrowRight className="ml-2 w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
