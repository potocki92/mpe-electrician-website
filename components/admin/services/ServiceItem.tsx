"use client";
import React, { useState } from "react";
import { Edit2, Trash2, EyeOff, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Service } from "@/types/types";
import { ServiceForm } from "./ServiceForm";

interface ServiceItemProps {
  service: Service;
  onUpdate: (id: string, data: any) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onToggleStatus: (id: string, currentStatus: boolean) => Promise<void>;
}

export function ServiceItem({
  service,
  onUpdate,
  onDelete,
  onToggleStatus,
}: ServiceItemProps) {
  const [isEditing, setIsEditing] = useState(false);

  if (isEditing) {
    return (
      <ServiceForm
        initialData={service}
        onSave={async (data) => {
          await onUpdate(service.id, data);
          setIsEditing(false);
        }}
        onCancel={() => setIsEditing(false)}
      />
    );
  }

  return (
    <div className="p-4 border rounded-lg flex flex-col md:flex-row gap-4 items-start justify-between">
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="font-bold text-foreground">{service.title}</h3>
          <Badge variant={service.is_active ? "default" : "secondary"}>
            {service.is_active ? "Widoczna" : "Ukryta"}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground mb-2">
          {service.description}
        </p>
        <p className="text-sm font-medium text-yellow-600">
          {service.price_from}
          {service.price_to ? ` - ${service.price_to}` : ""}
          {` zł / ${service.unit}`}
        </p>
      </div>

      <div className="flex gap-2 shrink-0">
        <Button
          className="cursor-pointer"
          size="icon"
          variant="outline"
          onClick={() => onToggleStatus(service.id, service.is_active)}
          title={service.is_active ? "Ukryj" : "Pokaż"}
        >
          {service.is_active ? (
            <EyeOff className="w-4 h-4" />
          ) : (
            <Eye className="w-4 h-4" />
          )}
        </Button>
        <Button
          className="cursor-pointer"
          size="icon"
          variant="outline"
          onClick={() => setIsEditing(true)}
        >
          <Edit2 className="w-4 h-4" />
        </Button>
        <Button
          className="cursor-pointer"
          size="icon"
          variant="destructive"
          onClick={() => onDelete(service.id)}
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
