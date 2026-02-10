"use client"
import { Loader2 } from "lucide-react";
import { ComponentProps } from "react";

import { Button } from "@/components/ui/button";

interface StepButtonProps extends ComponentProps<typeof Button> {
  isLoading?: boolean;
}

export const StepButton = ({
  children,
  isLoading,
  className,
  disabled,
  ...props
}: StepButtonProps) => {
  return (
    <Button
      {...props}
      variant="outline"
      disabled={isLoading || disabled}
      className={`py-7 rounded-xl font-bold uppercase text-xs transition-all  ${className}`}
    >
      {isLoading ? (
        <span className="flex items-center gap-2">
          <Loader2 className="h-4 w-4 animate-spin" />
          Przetwarzanie...
        </span>
      ) : (
        children
      )}
    </Button>
  );
};
