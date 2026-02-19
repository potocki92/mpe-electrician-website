"use client";
import { Loader2 } from "lucide-react";
import { ComponentProps, ReactNode } from "react";

import { useIsMobile } from "@/hooks/useIsMobile";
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
  ...props
}: UniversalButtonProps) => {
  const mobile = useIsMobile();

  const mobileClasses = "w-full px-4 py-3";
  const desktopClasses = "cursor-pointer hidden sm:flex h-9 px-4 py-3";

  const variants = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90",
    outline:
      "border border-border text-foreground hover:bg-muted hover:text-foreground",
    ghost: "bg-transparent text-foreground hover:bg-muted",
  };
  const finalClasses = cn(
    "z-10 flex items-center justify-center gap-2 font-semibold rounded-md text-sm transition-colors",
    variants[variant],
    mobile ? mobileClasses : desktopClasses,
    fullWidth && !mobile ? "w-full" : "",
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
