/** ui/layout/field_error.tsx - module in form layout architecture. */
"use client";
import React from "react";

import { cn } from "@/lib/utils";

export const FieldError = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <span className={cn("text-[11px] font-medium leading-none text-red-400/90", className)}>
    {children}
  </span>
);