import { ColumnDef, Service } from "@/types/types";
import { DataTable } from "../dataTables/DataTables";
import {
  ServicesExpandedDetails,
  ServicesSelectButton,
  ServicesPrice,
  ServiceTitle,
} from "@/components/services";

interface ServicesDesktopTableProps {
  services: Service[];
  selectedServices: string[];
  expandedId?: string | null;
  toggleService: (title: string) => void;
  setExpandedId?: (id: string | null) => void;
}

export function ServicesDesktopTable({
  services,
  selectedServices,
  toggleService,
}: ServicesDesktopTableProps) {
  const columns: ColumnDef<Service>[] = [
    {
      header: "Usługa",
      render: (item, isExpanded) => (
          <ServiceTitle
            title={item.title}
            isExpanded={isExpanded}
            isSelected={selectedServices.includes(item.title)}
          />
      ),
    },
    {
      header: <span className="text-yellow-500">Cena Netto</span>,
      render: (item) => (
          <ServicesPrice
            from={item.price_from}
            to={item.price_to}
            unit={item.unit}
          />
      ),
    },
    {
      header: "Wybór",
      className: "text-right",
      cellClassName: "text-right",
      render: (item) => (
        <ServicesSelectButton
          isSelected={selectedServices.includes(item.title)}
          onClick={(e) => {
            e.stopPropagation();
            toggleService(item.title);
          }}
        />
      ),
    },
  ];

  return (
    <DataTable
      data={services}
      columns={columns}
      getRowProps={(item) => ({
        itemScope: true,
        itemType: "https://schema.org/Service",
      })}
      getTableClassName={"hidden md:block"}
      getRowClassName={(item) =>
        selectedServices.includes(item.title)
          ? "bg-yellow-500/10 shadow-[inset_4px_0_0_0_#eab308]"
          : ""
      }
      renderSubComponent={(item) => (
        <ServicesExpandedDetails description={item.description} />
      )}
    />
  );
}
