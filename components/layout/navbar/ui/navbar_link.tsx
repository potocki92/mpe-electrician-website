"use client";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

import { NavbarLinkProps } from "../types";
export const NavbarLink = ({
  href,
  label,
  variant = "desktop",
  className,
  onClick,
  isActive,
}: NavbarLinkProps & { isActive?: boolean }) => {
  const baseStyles =
    variant === "desktop"
      ? "text-sm font-medium transition-colors relative py-2 px-1 group"
      : "flex items-center justify-between gap-3 w-full px-5 py-5 rounded-xl text-lg font-semibold border transition-colors";

  const stateStyles =
    variant === "mobile"
      ? isActive
        ? "text-primary border-primary/40 bg-primary/10"
        : "text-foreground border-border bg-secondary active:border-primary"
      : isActive
        ? "text-foreground"
        : "text-muted-foreground/80 hover:text-foreground";
  return (
    <a
      href={href}
      aria-current={isActive ? "location" : undefined}
      onClick={onClick}
      className={cn(baseStyles, stateStyles, className)}
    >
      {label}
      {variant === "mobile" && <ChevronRight size={20} aria-hidden="true" />}

      {variant === "desktop" && (
        <span
          className={cn(
            "absolute left-0 bottom-0 h-0.5 bg-primary transition-all duration-300 ease-out",
            isActive ? "w-full" : "w-0 group-hover:w-full",
          )}
        />
      )}
    </a>
  );
};
