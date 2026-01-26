"use client";

import * as React from "react";
import { format } from "date-fns";
import { pl } from "date-fns/locale";
import { Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface ContactCalendarProps {
  value: Date | undefined;
  onChange: (date: Date | undefined) => void;
}

export function ContactCalendar({ value, onChange }: ContactCalendarProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-white/70 block mb-2">
        Preferowany termin (opcjonalnie)
      </label>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant={"outline"}
            className={cn(
              "cursor-pointer w-full justify-start text-left font-normal bg-black/20 border-white/10 h-14 rounded-xl focus:border-yellow-500/50 transition-all",
              !value && "text-white/40",
            )}
          >
            <CalendarIcon className="mr-2 h-5 w-5 text-yellow-500" />
            {value ? (
              format(value, "PPP", { locale: pl })
            ) : (
              <span>Wybierz datę...</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="w-auto p-0 bg-[#1a1a1a] border-white/10"
          align="start"
        >
          <Calendar
            mode="single"
            selected={value}
            onSelect={onChange}
            disabled={(date) =>
              date < new Date() || date < new Date("1900-01-01")
            }
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
