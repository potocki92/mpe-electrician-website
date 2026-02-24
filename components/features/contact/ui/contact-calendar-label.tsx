"use client";

import { ReactNode } from "react";

interface ContactCalendarLabelProps {
  children: ReactNode;
}

/**
 * Label for the optional preferred contact date field.
 */
export const ContactCalendarLabel = ({ children }: ContactCalendarLabelProps) => {
  return (
    <label className="text-sm font-semibold text-white/70 block mb-2">
      {children}
    </label>
  );
};
