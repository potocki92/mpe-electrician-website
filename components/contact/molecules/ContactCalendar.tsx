"use client";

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
import { ContactCalendarLabel } from "../atoms/ContactCalendarLabel";
import { ContactCalendarTrigger } from "../atoms/ContactCalendarTrigger";

interface ContactCalendarProps {
  value: Date | undefined;
  onChange: (date: Date | undefined) => void;
}

export const ContactCalendar = ({ value, onChange }: ContactCalendarProps) => {
  return (
    <div className="space-y-2">
      <ContactCalendarLabel>Preferowany termin (opcjonalnie)</ContactCalendarLabel>
      <Popover>
        <PopoverTrigger asChild>
          <ContactCalendarTrigger value={value} />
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
};
