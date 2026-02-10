import { Edit2, Trash2, EyeOff, Eye, ChevronDown, ChevronRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ColumnDef, Service } from "@/types/types";

export const getServiceColumns = (
  onEdit: (service: Service) => void,
  onDelete: (id: string) => void,
  onToggle: (id: string, status: boolean) => void
): ColumnDef<Service>[] => [
  {
    header: "",
    className: "w-10",
    render: (_, isExpanded) => (
      isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />
    ),
  },
  {
    header: "Usługa",
    accessorKey: "title",
    className: "font-bold text-white",
  },
  {
    header: "Cena (PLN)",
    render: (service) => (
      <span className="text-yellow-500 font-medium">
        {service.price_from}{service.price_to ? ` - ${service.price_to}` : ""} / {service.unit}
      </span>
    ),
  },
  {
    header: "Status",
    render: (service) => (
      <Badge variant={service.is_active ? "default" : "secondary"} className="uppercase text-[10px]">
        {service.is_active ? "Widoczna" : "Ukryta"}
      </Badge>
    ),
  },
  {
    header: "Kolejność",
    accessorKey: "sort_order",
    className: "text-center w-20",
  },
  {
    header: "Akcje",
    className: "text-right",
    render: (service) => (
      <div className="flex justify-end gap-2" onClick={(e) => e.stopPropagation()}>
        <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => onToggle(service.id, service.is_active)}>
          {service.is_active ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </Button>
        <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => onEdit(service)}>
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:bg-destructive/10" onClick={() => onDelete(service.id)}>
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    ),
  },
];