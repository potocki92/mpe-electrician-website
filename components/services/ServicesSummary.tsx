"use client";
import { MessageSquare } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ServicesSummaryProps {
  selectedCount: number;
}

export function ServicesSummary({ selectedCount }: ServicesSummaryProps) {
  if (selectedCount === 0) return null;
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-2xl animate-in slide-in-from-bottom-10">
      <div className="bg-yellow-500 rounded-2xl p-4 shadow-2xl flex items-center justify-between">
        <div className="text-black pl-4">
          <p className="font-black uppercase text-xs">
            Wybrano usług: {selectedCount}
          </p>
          <p className="text-[10px] font-bold opacity-70">
            Wstępna wycena gotowa w formularzu
          </p>
        </div>
        <Button
          onClick={scrollToContact}
          className="bg-black text-yellow-500 hover:bg-neutral-900 rounded-xl font-bold uppercase text-xs"
        >
          Wyślij zapytanie <MessageSquare className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
