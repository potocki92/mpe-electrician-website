import { Service, ServiceType } from "@/types/types";
import { ContactServiceListItem } from "./ContactServiceListItem";

type ContactServiceListProps = {
  services: Service[];
  variant: ServiceType;
  isSelected: (s: Service["id"]) => boolean;
  onSelect: (s: Service["id"], isPackage: boolean) => void;
};
export const ContactServiceList = ({
  services,
  variant,
  isSelected,
  onSelect,
}: ContactServiceListProps) => {
  return (
    <div className="space-y-1">
      {services.map((s) => (
        <ContactServiceListItem
          key={s.id}
          title={s.title}
          description={s.description}
          selected={isSelected(s.id)}
          variant={variant}
          onClick={() => onSelect(s.id, variant === ServiceType.PACKAGE)}
        />
      ))}
    </div>
  );
};
