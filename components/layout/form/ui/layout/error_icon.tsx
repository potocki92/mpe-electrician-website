/** ui/layout/error_icon.tsx - module in form layout architecture. */
"use client";
import { AlertCircle } from "lucide-react";

import { cn } from "@/lib/utils";


export const ErrorIcon = ({ className }: { className?: string }) => (
  <AlertCircle 
    size={12} 
    className={cn("shrink-0 text-red-400/90", className)} 
  />
);