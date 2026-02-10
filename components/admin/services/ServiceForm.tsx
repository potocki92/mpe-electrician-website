"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save, X } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { UNITS_ARRAY } from "@/types/types";

import { serviceSchema, ServiceFormData } from "./serviceSchema";


interface ServiceFormProps {
  initialData?: any;
  onSave: (data: ServiceFormData) => void;
  onCancel: () => void;
}

export function ServiceForm({
  initialData,
  onSave,
  onCancel,
}: ServiceFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ServiceFormData>({
    resolver: zodResolver(serviceSchema),
    defaultValues: initialData
      ? {
          title: initialData.title,
          description: initialData.description,
          price_from: initialData.price_from,
          price_to: initialData.price_to,
          unit: initialData.unit,
          sort_order: initialData.sort_order,
        }
      : {
          title: "",
          description: "",
          price_from: 0,
          price_to: null,
          unit: "szt.",
          sort_order: 0,
        },
  });

  return (
    <form
      onSubmit={handleSubmit(onSave)}
      className="p-4 border rounded-lg bg-muted/30 space-y-4 w-full"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1 md:col-span-2">
          <Input {...register("title")} placeholder="Tytuł usługi" />
          {errors.title && (
            <p className="text-xs text-destructive">{errors.title.message}</p>
          )}
        </div>

        <div className="space-y-1">
          <Input
            type="number"
            {...register("price_from")}
            placeholder="Cena od"
          />
          {errors.price_from && (
            <p className="text-xs text-destructive">
              {errors.price_from.message}
            </p>
          )}
        </div>

        <div className="space-y-1">
          <Input
            type="number"
            {...register("price_to")}
            placeholder="Cena do (opcjonalnie)"
          />
        </div>

        <div className="space-y-1">
          <select {...register("unit")}>
            {UNITS_ARRAY.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
          {errors.unit && (
            <p className="text-xs text-destructive">{errors.unit.message}</p>
          )}
        </div>

        <div className="space-y-1">
          <Input
            type="number"
            {...register("sort_order")}
            placeholder="Kolejność (0, 1, 2...)"
          />
        </div>
      </div>

      <div className="space-y-1">
        <Textarea {...register("description")} placeholder="Opis/Uwagi" />
        {errors.description && (
          <p className="text-xs text-destructive">
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="flex gap-2">
        <Button type="submit" size="sm" disabled={isSubmitting}>
          <Save className="w-4 h-4 mr-1" /> Zapisz
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={onCancel}>
          <X className="w-4 h-4 mr-1" /> Anuluj
        </Button>
      </div>
    </form>
  );
}
