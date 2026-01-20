import { Award, Clock, Shield } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Niemiecki standard pracy",
    description:
      "Doświadczenie zdobyte na projektach w Niemczech gwarantuje najwyższą jakość wykonania i dbałość o każdy detal.",
  },
  {
    icon: Clock,
    title: "Punktualność",
    description:
      "Szanuję Twój czas. Zawsze stawiam się punktualnie i dotrzymuję ustalonych terminów realizacji.",
  },
  {
    icon: Shield,
    title: "Gwarancja jakości",
    description:
      "Każda praca wykonana jest z najwyższą starannością, z wykorzystaniem sprawdzonych materiałów i rozwiązań.",
  },
];

export function WhyMe() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Dlaczego <span className="text-primary">ja?</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Wybieram jakość ponad ilość. Każdy projekt traktuję indywidualnie,
            zapewniając pełne zaangażowanie.
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              {/* Icon */}
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full" />
                  <div className="relative bg-card border border-border p-5 rounded-2xl">
                    <feature.icon
                      className="w-8 h-8 text-primary"
                      strokeWidth={1.5}
                    />
                  </div>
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
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-border">
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
              5+
            </div>
            <div className="text-sm text-muted-foreground">
              Lat doświadczenia
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
              200+
            </div>
            <div className="text-sm text-muted-foreground">
              Zrealizowanych projektów
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
              100%
            </div>
            <div className="text-sm text-muted-foreground">
              Zadowolonych klientów
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
              DE
            </div>
            <div className="text-sm text-muted-foreground">
              Standard wykonania
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
