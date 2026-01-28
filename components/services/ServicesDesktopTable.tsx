import { ColumnDef, Service } from "@/types/types";
import {
  ServicesExpandedDetails,
  ServicesSelectButton,
  ServicesPrice,
  ServiceTitle,
} from "@/components/services";
import { DataTable } from "../dataTables";

interface ServicesDesktopTableProps {
  services: Service[];
  selectedServices: string[];
  toggleService: (title: string) => void;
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
    <DataTable className="hidden md:block">
      <DataTable.Table>
        <DataTable.Head columns={columns} />
        <DataTable.Body>
          <DataTable.Rows
            data={services}
            columns={columns}
            getRowProps={(item) => ({
              itemScope: true,
              itemType: "https://schema.org/Service",
            })}
            getRowClassName={(item) =>
              selectedServices.includes(item.title)
                ? "bg-yellow-500/10 shadow-[inset_4px_0_0_0_#eab308]"
                : ""
            }
            renderSubComponent={(item) => (
              <ServicesExpandedDetails description={item.description} />
            )}
          />
        </DataTable.Body>
      </DataTable.Table>
    </DataTable>
  );
}
