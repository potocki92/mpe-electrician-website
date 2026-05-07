"use client";
import { Loader2 } from "lucide-react";
import { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface UniversalButtonProps extends ComponentProps<"button"> {
  isLoading?: boolean;
  icon?: ReactNode;
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  fullWidth?: boolean;
}

export const UniversalButton = ({
  children,
  isLoading = false,
  icon,
  disabled,
  variant = "primary",
  fullWidth = false,
  className,
  ...props
}: UniversalButtonProps) => {

  const variants = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90",
    outline:
      "border border-border text-foreground hover:bg-muted hover:text-foreground",
    ghost: "bg-transparent text-foreground hover:bg-muted",
  };
  const finalClasses = cn(
    "z-10 flex items-center justify-center gap-2 font-semibold rounded-md text-sm transition-colors cursor-pointer touch-manipulation",
    variants[variant],
    "px-4 py-3 sm:h-9",
    fullWidth ? "w-full" : "w-full sm:w-auto",
    className,
  );
  return (
    <button
      {...props}
      disabled={disabled || isLoading}
      className={finalClasses}
    >
      <div className="flex items-center justify-center gap-2">
        {isLoading ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Przetwarzanie...</span>
          </>
        ) : (
          <>
            {icon && <span className="flex items-center">{icon}</span>}
            {children}
          </>
        )}
      </div>
    </button>
  );
};
