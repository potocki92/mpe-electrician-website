"use client";
import { RefObject } from "react";

import { cn } from "@/lib/utils";

import {
  SectionBadge,
  SectionBody,
  SectionDescription,
  SectionHeader,
  SectionTitle,
} from "./index";


interface SectionProps {
  children: React.ReactNode;
  ref?: RefObject<HTMLElement | null>;
  id?: string;
  className?: string;
}

const SectionRoot = ({ children, ref, id, className }: SectionProps) => {
  return (
    <section
    
        vaul-drawer-wrapper=""
      ref={ref}
      id={id}
      className={cn(
        "flex flex-col justify-center items-center pt-24 px-4 bg-[#0a0a0a] overflow-hidden",
        className,
      )}
    >
      {children}
    </section>
  );
};

export const Section = Object.assign(SectionRoot, {
  Header: SectionHeader,
  Body: SectionBody,
  Badge: SectionBadge,
  Description: SectionDescription,
  Title: SectionTitle,
});
