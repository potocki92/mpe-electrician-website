"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

import { DataTable } from "@/components/layout/data-tables/composable";
import { Button } from "@/components/ui/button";
import {
  createService,
  deleteService,
  toggleServiceStatus,
  updateService,
} from "@/lib/supabase/services-queries";
import { Service } from "@/types/types";

import { ServiceForm } from "./ServiceForm";
import { getServiceColumns } from "./ServiceTableConfig";


interface ServiceManagerProps {
  services: Service[];
  onMutation: () => Promise<void>;
}

export function ServiceManager({ services, onMutation }: ServiceManagerProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleAction = async (action: () => Promise<any>) => {
    await action();
    await onMutation();
  };

  const columns = getServiceColumns(
    (service) =>
      setEditingId(editingId === service.id ? null : service.id),
    (id) => handleAction(() => deleteService(id)),
    (id, current) => handleAction(() => toggleServiceStatus(id, current))
  );

  return (
    <div className="space-y-6 p-6">
      {/* HEADER + ADD BUTTON */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Lista Usług</h2>
          <p className="text-sm text-white/50">
            Zarządzaj cennikiem i widocznością usług
          </p>
        </div>
        <Button
          onClick={() => setIsAdding(!isAdding)}
          className="bg-yellow-600 hover:bg-yellow-700 text-white"
        >
          <Plus className="w-4 h-4 mr-2" /> Dodaj usługę
        </Button>
      </div>

      {/* ADD FORM */}
      {isAdding && (
        <div className="animate-in fade-in zoom-in-95 duration-200">
          <ServiceForm
            onSave={async (data) => {
              await handleAction(() => createService(data as any));
              setIsAdding(false);
            }}
            onCancel={() => setIsAdding(false)}
          />
        </div>
      )}

      {/* TABLE */}
      <DataTable>
        <DataTable.Table>
          <DataTable.Head columns={columns} />
          <DataTable.Body>
            <DataTable.Rows
              data={services}
              columns={columns}
              getRowClassName={(item) =>
                editingId === item.id ? "bg-white/5" : ""
              }
              renderSubComponent={(service) => (
                <div className="bg-black/20 p-6 rounded-xl border border-white/5 animate-in fade-in slide-in-from-top-2 duration-300">
                  <h4 className="text-sm font-semibold mb-4 text-white/70">
                    Edytuj szczegóły: {service.title}
                  </h4>
                  <ServiceForm
                    initialData={service}
                    onSave={async (data) => {
                      await handleAction(() => updateService(service.id, data));
                      setEditingId(null);
                    }}
                    onCancel={() => setEditingId(null)}
                  />
                </div>
              )}
            />
          </DataTable.Body>
        </DataTable.Table>
      </DataTable>
    </div>
  );
}
