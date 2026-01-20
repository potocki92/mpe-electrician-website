import { Shield, Clock, Award, MapPin } from "lucide-react";

const qualities = [
  {
    icon: Shield,
    title: "Precyzja",
    description: "Każdy detal ma znaczenie. Pracuję z najwyższą dokładnością.",
  },
  {
    icon: Clock,
    title: "Punktualność",
    description: "Zawsze na czas. Dotrzymuję ustalonych terminów.",
  },
  {
    icon: Award,
    title: "Europejskie standardy bezpieczeństwa",
    description: "Instalacje zgodne z normami EU i VDE.",
  },
];

export function GermanQuality() {
  return (
    <section className="py-20 bg-gradient-to-b from-card to-background relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              2 lata doświadczenia w Niemczech
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Standard <span className="text-primary">niemiecki</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Doświadczenie zdobyte przy realizacji projektów w Niemczech 
            gwarantuje najwyższą jakość i profesjonalizm.
          </p>
        </div>

        {/* Quality cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {qualities.map((quality) => (
            <div
              key={quality.title}
              className="relative bg-background/50 backdrop-blur-sm border border-border rounded-2xl p-8 text-center group hover:border-primary/50 transition-all duration-300"
            >
              {/* Icon */}
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full scale-0 group-hover:scale-100 transition-transform duration-500" />
                  <div className="relative bg-card border border-border p-4 rounded-xl group-hover:border-primary/50 transition-colors duration-300">
                    <quality.icon
                      className="w-8 h-8 text-primary"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {quality.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {quality.description}
              </p>
            </div>
          ))}
        </div>

        {/* German flag accent */}
        <div className="flex justify-center mt-12 gap-1">
          <div className="w-8 h-2 bg-black rounded-l-full" />
          <div className="w-8 h-2 bg-red-600" />
          <div className="w-8 h-2 bg-yellow-500 rounded-r-full" />
        </div>
      </div>
    </section>
  );
}
