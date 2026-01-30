import { Button } from "@/components/ui/button";
import { HeroHeading } from "../atoms/HeroHeading";
import { ArrowRight, MapPin } from "lucide-react"; // Opcjonalnie: ikony dodają profesjonalizmu

interface HeroContentProps {
  onActionClick: () => void;
}

export const HeroContent = ({ onActionClick }: HeroContentProps) => (
  <header className="max-w-3xl w-full flex flex-col items-start text-left gap-8 md:gap-10">
    
    <div className="space-y-6">
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-xs md:text-sm font-bold uppercase tracking-wider">
        <MapPin className="w-3 h-3 md:w-4 md:h-4" />
        Jelenia Góra • Bolesławiec
      </div>

      <HeroHeading>
        Instalacje Elektryczne
        <span className="block text-yellow-500 mt-2">
          w Domach Jednorodzinnych
        </span>
      </HeroHeading>

      <div className="border-l-4 border-yellow-500 pl-4 md:pl-6 ml-1">
        <p className="text-lg md:text-2xl text-white/90 font-medium leading-relaxed">
          Kompleksowe Wykonawstwo • Pomiary • Modernizacje
        </p>
      </div>
    </div>

    <div className="space-y-6 max-w-xl">
      <div className="space-y-3">
        <p className="text-xs md:text-sm text-yellow-500 font-bold uppercase tracking-[0.2em] opacity-90">
          Niemiecka precyzja (Normy VDE)
        </p>
        <p className="text-sm md:text-lg text-zinc-300 font-normal leading-relaxed">
          Gwarantuję porządek w rozdzielnicy i najwyższe standardy bezpieczeństwa. 
          Twój dom zasługuje na instalację, o którą nie będziesz musiał się martwić przez lata.
        </p>
      </div>
    </div>

    <div className="w-full sm:w-auto pt-2">
      <Button
        aria-label="Zamów darmową wycenę"
        onClick={onActionClick}
        className="group relative w-full sm:w-auto h-14 sm:h-16 px-8 text-base sm:text-lg font-bold bg-yellow-500 text-black hover:bg-yellow-400 rounded-xl transition-all shadow-[0_0_20px_-5px_rgba(234,179,8,0.4)] hover:shadow-[0_0_30px_-5px_rgba(234,179,8,0.6)] active:scale-[0.98]"
      >
        <span className="flex items-center justify-center gap-3">
          Darmowa wycena
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </span>
      </Button>
      <p className="mt-3 text-xs text-zinc-500 text-center sm:text-left pl-1">
        Bez zobowiązań • Odpowiedź w 24h
      </p>
    </div>
  </header>
);