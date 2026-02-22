"use client";
import { cn } from "@/lib/utils";
import { NavbarLinkProps } from "@/types/types";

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
      : "block w-full px-6 py-4 rounded-xl text-base font-medium transition-all active:scale-[0.98]";

  const stateStyles = 
    variant === "mobile"
    ? isActive 
      ? "text-foreground bg-secondary" 
      : "text-muted-foreground/80 hover:text-foreground hover:bg-secondary/60"
    : isActive
      ? "text-foreground"
      : "text-muted-foreground/80 hover:text-foreground";
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(baseStyles, stateStyles, className)}
    >
      {label}
      
      {variant === "desktop" && (
        <span 
          className={cn(
            "absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300 ease-out",
            isActive ? "w-full" : "w-0 group-hover:w-full"
          )} 
        />
      )}
    </a>
  );
};