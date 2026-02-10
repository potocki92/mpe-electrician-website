"use client";
import { cn } from "@/lib/utils";
import { NavbarLinkProps } from "@/types/types";

export const NavbarLink = ({
  href,
  label,
  variant = "desktop",
  className,
  onClick,
}: NavbarLinkProps) => {
  const baseStyles =
    variant === "desktop"
      ? "text-sm font-medium text-muted-foreground hover:text-foreground relative group"
      : "block w-full px-4 py-3 rounded-lg text-foreground hover:bg-secondary transition-colors";

  return (
    <a
      href={href}
      rel="noopener noreferrer"
      onClick={onClick}
      className={cn(baseStyles, className)}
    >
      {label}
      {variant === "desktop" && (
        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
      )}
    </a>
  );
};
