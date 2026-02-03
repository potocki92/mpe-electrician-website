import { cn } from "@/lib/utils";
import { ServiceCheckIcon } from "../atoms/ContactServiceCheckIcon";
import { SERVICE_TYPE } from "@/types/types";
import { ContactServiceTooltip } from "../atoms/ContactServiceTooltip";

type ContactServiceListItemProps = {
  title: string;
  description: string;
  selected: boolean;
  variant: SERVICE_TYPE;
  onClick: () => void;
};
export const ContactServiceListItem = ({
  title,
  description,
  selected,
  variant,
  onClick,
}: ContactServiceListItemProps) => {
  return (
    <ContactServiceTooltip content={description}>
      <div
        onClick={onClick}
        className={cn(
          "flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all border",
          selected
            ? variant === SERVICE_TYPE.PACKAGE
              ? "bg-blue-600/20 text-blue-400 border-blue-600/30"
              : "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
            : "text-white/70 border-transparent hover:bg-white/5",
        )}
      >
        <div className="flex flex-col pr-2">
          <div className="flex gap-2">
            <span className="text-xs sm:text-sm">{title}</span>
          </div>
          {variant === SERVICE_TYPE.PACKAGE && description && (
            <span className="text-[10px] text-white/40">{description}</span>
          )}
        </div>

        <ServiceCheckIcon active={selected} variant={variant} />
      </div>
    </ContactServiceTooltip>
  );
};
