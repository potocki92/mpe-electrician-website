"use client";

import { cn } from "@/lib/utils";

import { SectionBadge } from "./section_badge";
import { SectionBody } from "./section_body";
import { SectionDescription } from "./section_description";
import { SectionHeader } from "./section_header";
import { SectionTitle } from "./section_title";
import type { SectionRootProps } from "./types";

const SECTION_BASE_CLASSNAME =
  "flex flex-col justify-center items-center pt-24 px-4 bg-[#0a0a0a] overflow-hidden";

const SectionRoot = ({ children, ref, id, className }: SectionRootProps) => {
  return (
    <section
      vaul-drawer-wrapper=""
      ref={ref}
      id={id}
      className={cn(SECTION_BASE_CLASSNAME, className)}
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
