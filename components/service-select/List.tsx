import { Service, ServiceType } from "@/types/types";
import { ServiceSelect } from "../service-select"

type ListProps = {
  services: Service[];
  variant: ServiceType;
  isSelected: (s: Service["id"]) => boolean;
  onSelect: (s: Service["id"], isPackage: boolean) => void;
};
export const List = ({
  services,
  variant,
  isSelected,
  onSelect,
}: ListProps) => {
  return (
    <div className="space-y-1">
      {services.map((s) => (
        <ServiceSelect.Item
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
