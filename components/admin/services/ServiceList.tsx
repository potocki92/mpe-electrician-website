"use client";
import React from "react";
import { Service } from "@/types/types";
import { ServiceItem } from "./ServiceItem";

interface ServiceListProps {
  services: Service[];
  onUpdate: (id: string, data: any) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onToggleStatus: (id: string, currentStatus: boolean) => Promise<void>;
}

export function ServiceList({ services, onUpdate, onDelete, onToggleStatus }: ServiceListProps) {
  if (services.length === 0) {
    return (
      <div className="text-center py-12 border border-dashed rounded-lg text-muted-foreground">
        Brak usług w bazie danych.
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {services.map((service) => (
        <ServiceItem
          key={service.id}
          service={service}
          onUpdate={onUpdate}
          onDelete={onDelete}
          onToggleStatus={onToggleStatus}
        />
      ))}
    </div>
  );
}
