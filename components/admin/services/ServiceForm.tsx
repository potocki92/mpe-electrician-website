"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useId, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Save, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { UNITS_ARRAY, type Service } from "@/types/types";
import { serviceSchema, type ServiceFormData } from "./serviceSchema";

interface ServiceFormProps {
  initialData?: Service;
  onSave: (data: ServiceFormData) => void | Promise<void>;
  onCancel: () => void;
  formId?: string;
  onDirtyChange?: (dirty: boolean) => void;
  onBusyChange?: (busy: boolean) => void;
}
const selectClass = "h-11 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground";
const toOptionalNumber = (value: string | number | null) => value === "" || value === null ? null : Number(value);
function ErrorText({ message }: { message?: string }) { return message ? <p role="alert" className="text-xs text-red-400">{message}</p> : null; }

export function ServiceForm({ initialData, onSave, onCancel, formId, onDirtyChange, onBusyChange }: ServiceFormProps) {
  const uid = useId();
  const [saveError, setSaveError] = useState("");
  const { register, handleSubmit, formState: { errors, isSubmitting, isDirty } } = useForm<ServiceFormData>({
    resolver: zodResolver(serviceSchema),
    defaultValues: {
      title: initialData?.title ?? "", description: initialData?.description ?? "", price_from: initialData?.price_from ?? 0,
      price_to: initialData?.price_to ?? null, unit: initialData?.unit ?? "szt.", sort_order: initialData?.sort_order ?? 0,
    },
  });
  useEffect(() => { onDirtyChange?.(isDirty); }, [isDirty, onDirtyChange]);
  useEffect(() => { onBusyChange?.(isSubmitting); }, [isSubmitting, onBusyChange]);
  const save = handleSubmit(async data => {
    setSaveError("");
    try { await onSave(data); } catch { setSaveError("Nie udało się zapisać usługi. Sprawdź połączenie i spróbuj ponownie."); }
  });
  return <form id={formId} onSubmit={save} className="space-y-5">
    {saveError && <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">{saveError}</p>}
    <fieldset disabled={isSubmitting} className="space-y-5">
      <section className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5">
        <h3 className="text-sm font-semibold">Informacje o usłudze</h3>
        <div className="space-y-2"><label htmlFor={uid + "-title"} className="text-sm font-medium">Nazwa usługi</label><Input id={uid + "-title"} className="h-11 bg-background" {...register("title")} placeholder="Np. Montaż gniazdka" aria-invalid={!!errors.title} /><ErrorText message={errors.title?.message} /></div>
        <div className="space-y-2"><label htmlFor={uid + "-description"} className="text-sm font-medium">Opis</label><Textarea id={uid + "-description"} className="min-h-32 bg-background leading-6" {...register("description")} placeholder="Zakres i szczegóły usługi" aria-invalid={!!errors.description} /><ErrorText message={errors.description?.message} /></div>
      </section>
      <section className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5">
        <h3 className="text-sm font-semibold">Cennik</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="min-w-0 space-y-2"><label htmlFor={uid + "-from"} className="text-sm font-medium">Cena od (zł)</label><Input id={uid + "-from"} className="h-11 bg-background" type="number" min="0" step="0.01" inputMode="decimal" {...register("price_from", { valueAsNumber: true })} aria-invalid={!!errors.price_from} /><ErrorText message={errors.price_from?.message} /></div>
          <div className="min-w-0 space-y-2"><label htmlFor={uid + "-to"} className="text-sm font-medium">Cena do (zł)</label><Input id={uid + "-to"} className="h-11 bg-background" type="number" min="0" step="0.01" inputMode="decimal" {...register("price_to", { setValueAs: toOptionalNumber })} placeholder="Opcjonalnie" aria-invalid={!!errors.price_to} /><ErrorText message={errors.price_to?.message} /></div>
        </div>
        <div className="space-y-2"><label htmlFor={uid + "-unit"} className="text-sm font-medium">Jednostka rozliczenia</label><select id={uid + "-unit"} className={selectClass} {...register("unit")}>{UNITS_ARRAY.map(u => <option key={u} value={u}>{u}</option>)}</select><ErrorText message={errors.unit?.message} /></div>
      </section>
      <section className="space-y-3 rounded-xl border border-border bg-card p-4 sm:p-5">
        <h3 className="text-sm font-semibold">Pozycja w katalogu</h3>
        <div className="space-y-2"><label htmlFor={uid + "-order"} className="text-sm font-medium">Kolejność wyświetlania</label><Input id={uid + "-order"} className="h-11 bg-background" type="number" min="0" step="1" inputMode="numeric" {...register("sort_order", { valueAsNumber: true })} aria-invalid={!!errors.sort_order} /><p className="text-xs text-muted-foreground">Mniejsza liczba oznacza wyższą pozycję.</p><ErrorText message={errors.sort_order?.message} /></div>
      </section>
    </fieldset>
    {!formId && <div className="flex gap-2"><Button type="submit" disabled={isSubmitting}><Save /> Zapisz</Button><Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}><X /> Anuluj</Button></div>}
  </form>;
}
