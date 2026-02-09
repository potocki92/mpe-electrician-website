// components/hero/atoms/HeroCta.tsx
import { Button } from "@/components/ui/button";
import { useHeroCTA } from "@/hooks/useHeroCTA";
import { ArrowRight } from "lucide-react";
import { ContactDrawer } from "@/components/organisms/drawer/ContactDrawer";

interface HeroCtaProps {
  label: string;
  subLabel: string;
}

export const HeroCta = ({ label, subLabel }: HeroCtaProps) => {
  const { drawerOpen, setDrawerOpen, handleCTA } = useHeroCTA();

  return (
    <div className="w-full sm:w-auto pt-2">
      <Button
        onClick={handleCTA}
        aria-label={label}
        className="group relative w-full sm:w-auto h-14 sm:h-16 px-8 text-base sm:text-lg font-bold
        bg-yellow-500 text-black hover:bg-yellow-400 rounded-xl transition-all
        shadow-[0_0_20px_-5px_rgba(234,179,8,0.4)]
        hover:shadow-[0_0_30px_-5px_rgba(234,179,8,0.6)]
        active:scale-[0.98]"
      >
        <span className="flex items-center justify-center gap-3">
          {label}
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </span>
      </Button>

      <p className="mt-3 text-xs text-zinc-500 text-center sm:text-left pl-1">
        {subLabel}
      </p>

      {/* Drawer renderuje się tutaj, blisko akcji */}
      <ContactDrawer open={drawerOpen} onOpenChange={setDrawerOpen} />
    </div>
  );
};