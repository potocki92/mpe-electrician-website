import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { ComponentProps } from "react";

export const ContactTextarea = ({
  className,
  ...props
}: ComponentProps<typeof Textarea>) => (
  <Textarea
    {...props}
    className={cn(
      "bg-black/20 border-white/10 rounded-xl transition-all resize-none",
      "min-h-[200px] text-base md:min-h-[150px] md:text-sm",
      "focus:border-yellow-500/50",
      "w-full block",
      "break-all whitespace-pre-wrap overflow-wrap-anywhere",
      className,
    )}
  />
);
