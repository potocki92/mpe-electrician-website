import { Textarea } from "@/components/ui/textarea";
import { ComponentProps } from "react";

export const ContactTextarea = ({
  className,
  ...props
}: ComponentProps<typeof Textarea>) => (
  <Textarea
    {...props}
    className={`bg-black/20 border-white/10 rounded-xl min-h-[150px] focus:border-yellow-500/50 transition-all resize-none ${className}`}
  />
);
