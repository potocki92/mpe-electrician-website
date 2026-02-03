import { Input } from "@/components/ui/input";
import { ComponentProps } from "react";

export const ContactInput = ({
  className,
  ...props
}: ComponentProps<typeof Input>) => (
  <Input
    {...props}
    className={`bg-background/50 border-white/10 focus:border-yellow-500/50 transition-colors ${className}`}
  />
);
