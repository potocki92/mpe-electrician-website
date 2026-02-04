import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type ContactServceTooltipProps = {
  content: string;
  children: React.ReactNode;
};
export const ContactServiceTooltip = ({
  content,
  children,
}: ContactServceTooltipProps) => {
  return (
    <Tooltip delayDuration={200}>
      <TooltipTrigger asChild>
        <div className="w-full">{children}</div>
      </TooltipTrigger>
      <TooltipContent
        side="top"
        className="hidden md:block z-9999 max-w-xs w-3xs text-xs leading-relaxed"
      >
        {content}
      </TooltipContent>
    </Tooltip>
  );
};
