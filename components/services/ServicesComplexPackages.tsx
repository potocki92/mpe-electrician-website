import { useServiceContext } from "@/context/ServiceContext";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useServices } from "@/hooks/useServices";

export function ServicesComplexPackages() {
  const { setServices, selectedServices } = useServiceContext();
  const { services, packages } = useServices();

  const handleSelectPackage = (id: string) => {
    const serviceFromDb = services.find((s) => s.id === id);
    if (!serviceFromDb) return;

    // Jeśli klikniemy w już zaznaczony - odznaczamy. Jeśli w inny - zaznaczamy tylko ten.
    if (selectedServices.includes(serviceFromDb.id)) {
      setServices([]);
    } else {
      setServices([serviceFromDb.id]);
      // Przewijamy do kontaktu tylko przy wyborze
      setTimeout(() => {
        document
          .getElementById("contact")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  };

  return (
    <div className="my-12">
      <div className="flex items-center gap-4 mb-12">
        <div className="h-px bg-white/10 grow" />
        <h3 className="text-white/50 uppercase tracking-widest text-[10px] font-black whitespace-nowrap">
          Instalacje kompleksowe – wycena indywidualna
        </h3>
        <div className="h-px bg-white/10 grow" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        {packages.map((pkg) => {
          const serviceFromDb = services.find((s) => s.id === pkg.id);
          const isSelected = serviceFromDb
            ? selectedServices.includes(serviceFromDb.id)
            : false;
          return (
            <article
              key={pkg.id}
              onClick={() => handleSelectPackage(pkg.id)}
              className={cn(
                "group relative cursor-pointer p-6 rounded-2xl transition-all duration-500 overflow-hidden",
                "border backdrop-blur-sm",
                isSelected
                  ? "bg-yellow-500/10 border-yellow-500 shadow-[0_0_30px_rgba(234,179,8,0.15)]"
                  : "bg-white/3 border-white/5 hover:border-white/20 hover:bg-white/5",
              )}
            >
              {/* Efekt poświaty w rogu dla zaznaczonej karty */}
              {isSelected && (
                <div className="absolute -top-12 -right-12 w-24 h-24 bg-yellow-500/20 blur-3xl rounded-full" />
              )}

              <div className="flex justify-between items-start mb-4">
                <div className={cn("flex items-center gap-4-500")}>
                  {pkg.icon && (
                    <Image
                      alt={pkg.title}
                      width={64}
                      height={64}
                      src={pkg.icon}
                    />
                  )}
                  <h3
                    className={cn(
                      "text-xl font-bold text-white tracking-tight leading-tight group-hover:text-yellow-500 transition-colors",
                      isSelected ? "text-yellow-500" : "text-white",
                    )}
                  >
                    {pkg.title}
                  </h3>
                </div>

                {isSelected && (
                  <div className="bg-yellow-500 rounded-full p-1 animate-in zoom-in duration-300">
                    <Check className="w-3 h-3 text-black stroke-[3px]" />
                  </div>
                )}
              </div>

              <p
                className={cn(
                  "text-white/50 leading-relaxed text-sm",
                  isSelected ? "text-white/80" : "text-white/40",
                )}
              >
                {pkg.description}
              </p>
              <div className="flex flex-wrap gap-1.5 mt-4">
                {pkg.features?.map((feat) => (
                  <span
                    key={feat}
                    className={cn(
                      "text-[9px] uppercase font-bold px-2 py-0.5 rounded-full border",
                      isSelected
                        ? "bg-yellow-500/20 border-yellow-500/30 text-yellow-500"
                        : "bg-white/5 border-white/10 text-white/30",
                    )}
                  >
                    {feat}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
