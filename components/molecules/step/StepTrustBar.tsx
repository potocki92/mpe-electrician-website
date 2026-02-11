"use client";
import { Clock, PhoneOff, ShieldCheck } from "lucide-react";

import { StepTrustItem } from "@/components/atoms/step";
import { cn } from "@/lib/utils";

export const StepTrustBar = ({ className }: { className?: string }) => (
  <div className={cn("w-full pt-2 border-t border-white/5", className)}>
    <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-8 max-w-md mx-auto">
      <StepTrustItem
        icon={ShieldCheck}
        label="Dane chronione"
        iconColor="text-emerald-500"
      />

      <div className="hidden sm:block w-1 h-1 rounded-full bg-zinc-800" />

      <StepTrustItem
        icon={Clock}
        label="Odp. w 24h"
        iconColor="text-yellow-500"
      />

      <div className="hidden sm:block w-1 h-1 rounded-full bg-zinc-800" />

      <StepTrustItem
        icon={PhoneOff}
        label="Bez spamu"
        iconColor="text-blue-500"
      />
    </div>
  </div>
);
