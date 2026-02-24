"use client";

import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { ContactCalendarLabel, ContactCalendarTrigger } from "./ui";

interface ContactCalendarProps {
  value: Date | undefined;
  onChange: (date: Date | undefined) => void;
}

/**
 * Date picker field used in the contact form.
 */
export const ContactCalendar = ({ value, onChange }: ContactCalendarProps) => {
  return (
    <div className="space-y-2">
      <ContactCalendarLabel>Preferowany termin (opcjonalnie):</ContactCalendarLabel>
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
