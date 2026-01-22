"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { serviceSchema, ServiceFormData } from "./serviceSchema"; // lub z tego samego pliku

interface ServiceFormProps {
  initialData?: ServiceFormData;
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
    defaultValues: initialData || {
      title: "",
      description: "",
      price_display: "",
    },
  });

  return (
    <form
      onSubmit={handleSubmit(onSave)}
      className="p-4 border rounded-lg bg-muted/30 space-y-4 w-full"
    >
      <div className="space-y-1">
        <Input
          {...register("title")}
          placeholder="Tytuł usługi"
          className={errors.title ? "border-destructive" : ""}
        />
        {errors.title && (
          <p className="text-xs text-destructive">{errors.title.message}</p>
        )}
      </div>

      <div className="space-y-1">
        <Textarea
          {...register("description")}
          placeholder="Opis usługi"
          className={errors.description ? "border-destructive" : ""}
        />
        {errors.description && (
          <p className="text-xs text-destructive">
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="space-y-1">
        <Input
          {...register("price_display")}
          placeholder="Cena (np. od 199 zł)"
          className={errors.price_display ? "border-destructive" : ""}
        />
        {errors.price_display && (
          <p className="text-xs text-destructive">
            {errors.price_display.message}
          </p>
        )}
      </div>

      <div className="flex gap-2">
        <Button
          type="submit"
          size="sm"
          disabled={isSubmitting}
          className="cursor-pointer"
        >
          <Save className="w-4 h-4 mr-1" />
          {isSubmitting ? "Zapisywanie..." : "Zapisz"}
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={onCancel}
          className="cursor-pointer"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    </form>
  );
}
