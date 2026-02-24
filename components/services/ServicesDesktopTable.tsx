"use client";
import {
  ServicesExpandedDetails,
  ServicesSelectButton,
  ServicesPrice,
  ServiceTitle,
} from "@/components/services";
import { useServiceSelection } from "@/hooks/service/useServiceSelection";
import { ColumnDef, Service } from "@/types/types";

import { DataTable } from "../layout/data-tables/composable";


interface ServicesDesktopTableProps {
  services: Service[];
  selectedServices: string[];
  toggleService: (id: string) => void;
}

export const ServicesDesktopTable = ({
  services,
  toggleService,
}: ServicesDesktopTableProps) => {
  const { selectedServices, handleSelection, isSelected } =
    useServiceSelection();
  const columns: ColumnDef<Service>[] = [
    {
      header: "Usługa",
      render: (item, isExpanded) => (
        <ServiceTitle
          title={item.title}
          isExpanded={isExpanded}
          isSelected={isSelected(item.id)}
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
          isSelected={selectedServices.includes(item.id)}
          onClick={(e) => {
            e.stopPropagation();
            handleSelection(item.id);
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
              isSelected(item.id)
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
};
