"use client";
import React, { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Service } from "@/types/types";
import {
  getAdminServices,
  createService,
  deleteService,
  toggleServiceStatus,
  updateService,
} from "@/lib/supabase/services-queries"; //
import { ServiceList } from "./ServiceList";
import { ServiceForm } from "./ServiceForm";

interface ServiceManagerProps {
  services: Service[];
  onMutation: () => Promise<void>;
}

export function ServiceManager({ services, onMutation }: ServiceManagerProps) {
  const [isAdding, setIsAdding] = useState(false);

  const handleAction = async (action: () => Promise<any>) => {
    await action();
    await onMutation();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Usługi</h2>
        <Button className="cursor-pointer" onClick={() => setIsAdding(true)}>
          Dodaj usługę
        </Button>
      </div>

      {isAdding && (
        <ServiceForm
          onSave={async (data) => {
            await handleAction(() => createService(data as any));
            setIsAdding(false);
          }}
          onCancel={() => setIsAdding(false)}
        />
      )}

      <ServiceList
        services={services}
        onUpdate={(id, data) => handleAction(() => updateService(id, data))}
        onDelete={(id) => handleAction(() => deleteService(id))}
        onToggleStatus={(id, current) =>
          handleAction(() => toggleServiceStatus(id, current))
        }
      />
    </div>
  );
}
