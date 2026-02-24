/** ui/layout/field_microcopy.tsx - module in form layout architecture. */
"use client";
import { ReactNode } from "react";

import { cn } from "@/lib/utils";

export const FieldMicrocopy = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <div
    className={cn(
      "text-[11px] leading-normal text-white/40 px-1 mb-1",
      className,
    )}
  >
    {children}
  </div>
);
