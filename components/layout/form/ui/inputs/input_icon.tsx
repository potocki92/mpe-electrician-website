/** ui/inputs/input_icon.tsx - module in form layout architecture. */
"use client";
import { LucideIcon } from "lucide-react";

/**
 * InputIcon
 *
 * Decorative icon rendered inside input fields.
 * Used purely for visual enhancement.
 */
export const InputIcon = ({ icon: Icon }: { icon: LucideIcon }) => (
  <Icon
    size={18}
    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
  />
);
