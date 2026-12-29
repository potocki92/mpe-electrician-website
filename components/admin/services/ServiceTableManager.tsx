"use client";

import { Plus, Search, Eye, EyeOff, ChevronRight, Save, Trash2, Wrench, Layers3, Zap } from "lucide-react";
import { useMemo, useState } from "react";
import { AdminDrawer } from "@/components/admin/AdminDrawer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createService, deleteService, toggleServiceStatus, updateService } from "@/lib/supabase/services-queries";
import { ServiceType, type Service } from "@/types/types";
import { ServiceForm } from "./ServiceForm";
import type { ServiceFormData } from "./serviceSchema";

interface ServiceManagerProps { services: Service[]; onMutation: () => Promise<void>; }
const formatter = new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 2 });
const price = (service: Service) => `${formatter.format(service.price_from)}${service.price_to !== null && service.price_to !== undefined ? " – " + formatter.format(service.price_to) : ""} zł / ${service.unit}`;
const kind = (service: Service) => service.type === ServiceType.PACKAGE ? "Pakiet" : service.type === ServiceType.COMPLEX ? "Kompleksowa" : "Usługa";
const match = (service: Service, filter: string) => filter === "all" || (filter === "active" ? service.is_active : !service.is_active);
function Visibility({ active }: { active: boolean }) { return <span className={"inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium " + (active ? "bg-emerald-500/10 text-emerald-300" : "bg-muted text-muted-foreground")}><span className="size-1.5 rounded-full bg-current" />{active ? "Widoczna" : "Ukryta"}</span>; }

export function ServiceManager({ services, onMutation }: ServiceManagerProps) {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("order");
  const [selection, setSelection] = useState<string | "new" | null>(null);
  const [open, setOpen] = useState(false);
  const [drawerSession, setDrawerSession] = useState(0);
  const [dirty, setDirty] = useState(false);
  const [formBusy, setFormBusy] = useState(false);
  const [mutating, setMutating] = useState(false);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [drawerError, setDrawerError] = useState("");
  const selected = services.find(service => service.id === selection);
  const adding = selection === "new";
  const busy = formBusy || mutating;
  const visible = useMemo(() => {
    const search = query.trim().toLocaleLowerCase("pl");
    return services.filter(s => match(s, filter) && (!search || [s.title, s.description, kind(s)].some(t => (t ?? "").toLocaleLowerCase("pl").includes(search))))
      .sort((a, b) => sort === "name" ? a.title.localeCompare(b.title, "pl") : sort === "price" ? a.price_from - b.price_from : (a.sort_order ?? 0) - (b.sort_order ?? 0));
  }, [services, filter, query, sort]);
  const begin = (id: string) => { setSelection(id); setDrawerSession(n => n + 1); setOpen(true); setDirty(false); setFormBusy(false); setError(""); setFeedback(""); setDrawerError(""); };
  const close = () => setOpen(false);
  const change = async (action: () => Promise<unknown>, message: string, closeAfter = false) => {
    setMutating(true); setDrawerError(""); setError(""); setFeedback("");
    let saved = false;
    try { await action(); saved = true; await onMutation(); setFeedback(message); if (closeAfter) { setDirty(false); close(); } }
    catch (cause) {
      const msg = saved ? "Zmiana zapisana, ale nie udało się odświeżyć katalogu. Odśwież panel." : "Nie udało się wykonać operacji. Spróbuj ponownie.";
      setError(msg); setDrawerError(msg); if (saved && closeAfter) { setDirty(false); close(); } if (!saved) throw cause;
    } finally { setMutating(false); if (saved && closeAfter) setFormBusy(false); }
  };
  const save = async (data: ServiceFormData) => {
    if (adding) await change(() => createService({ ...data, type: ServiceType.SINGLE, is_featured: false }), "Dodano usługę.", true);
    else if (selected) await change(() => updateService(selected.id, data), "Zapisano zmiany usługi.", true);
  };
  const run = (action: () => Promise<unknown>, message: string, closeAfter = false) => { if (!busy && !dirty) void change(action, message, closeAfter).catch(() => undefined); };
  return <section className="space-y-4">
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div><h2 className="text-xl font-semibold tracking-tight">Katalog usług</h2><p className="mt-1 text-sm text-muted-foreground">Cennik i widoczność na stronie</p></div>
      <Button className="h-11 rounded-xl" onClick={() => begin("new")} disabled={busy}><Plus /> Dodaj usługę</Button>
    </div>
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="flex gap-1 overflow-x-auto border-b border-border p-3" aria-label="Filtr usług">
        {[{ key: "all", label: "Wszystkie" }, { key: "active", label: "Widoczne" }, { key: "hidden", label: "Ukryte" }].map(f => <button key={f.key} type="button" aria-pressed={filter === f.key} onClick={() => setFilter(f.key)} className={"flex min-h-10 shrink-0 items-center gap-2 rounded-lg px-3 text-sm font-medium " + (filter === f.key ? "bg-primary/15 text-primary" : "text-muted-foreground hover:bg-muted")}>
          {f.key === "all" ? <Layers3 className="size-4" /> : f.key === "active" ? <Eye className="size-4" /> : <EyeOff className="size-4" />}{f.label}<span className="rounded bg-background/70 px-1.5 py-0.5 text-xs tabular-nums">{services.filter(s => match(s, f.key)).length}</span></button>)}
      </div>
      <div className="flex flex-col gap-2 border-b border-border p-3 sm:flex-row sm:p-4">
        <div className="relative min-w-0 flex-1"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><Input className="h-11 bg-background pl-9" aria-label="Szukaj usługi" placeholder="Szukaj nazwy lub opisu…" value={query} onChange={e => setQuery(e.target.value)} /></div>
        <select aria-label="Sortowanie usług" className="h-11 rounded-lg border border-border bg-background px-3 text-sm" value={sort} onChange={e => setSort(e.target.value)}><option value="order">Kolejność w katalogu</option><option value="name">Nazwa A–Z</option><option value="price">Cena rosnąco</option></select>
      </div>
      {error && <p role="alert" className="px-4 py-3 text-sm text-red-400">{error}</p>}
      {feedback && <p role="status" className="px-4 py-3 text-sm text-emerald-400">{feedback}</p>}
      <div className="flex items-center justify-between bg-background/30 px-4 py-2.5 text-xs text-muted-foreground"><span>{visible.length} usług</span><span className="hidden sm:inline">Cena • Widoczność</span></div>
      {!visible.length && <div className="grid justify-items-center gap-2 px-4 py-14 text-center"><div className="grid size-12 place-items-center rounded-2xl bg-muted"><Wrench className="size-6 text-muted-foreground" /></div><p className="font-medium">Brak usług</p><p className="text-sm text-muted-foreground">Zmień filtr lub dodaj nową usługę.</p></div>}
      <ul className="divide-y divide-border">
        {visible.map(service => <li key={service.id}><button type="button" aria-haspopup="dialog" disabled={busy} onClick={() => begin(service.id)} className="group grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 py-4 text-left transition-colors hover:bg-white/[0.035] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-primary sm:gap-4 sm:px-5">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary" aria-hidden>{service.type === ServiceType.SINGLE ? <Zap className="size-5" /> : <Layers3 className="size-5" />}</span>
          <div className="min-w-0 space-y-1"><p className="break-words font-semibold">{service.title}</p><p className="truncate text-xs text-muted-foreground">{kind(service)} · Pozycja {service.sort_order ?? "—"}</p><div className="flex flex-wrap items-center gap-2 sm:hidden"><span className="text-xs font-medium text-primary">{price(service)}</span><Visibility active={service.is_active} /></div><p className="hidden truncate text-xs text-muted-foreground sm:block">{service.description}</p></div>
          <div className="flex items-center gap-4"><div className="hidden flex-col items-end gap-1.5 sm:flex"><span className="text-sm font-medium text-primary tabular-nums">{price(service)}</span><Visibility active={service.is_active} /></div><ChevronRight className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" /></div>
        </button></li>)}
      </ul>
    </div>
    {(adding || selected) && <AdminDrawer key={drawerSession} open={open} onClose={close} title={adding ? "Dodaj usługę" : "Edytuj usługę"} description={adding ? "Nowa usługa w katalogu MPE" : selected!.title} dirty={dirty} busy={busy}
      footer={<div className="flex gap-2"><Button type="button" variant="outline" className="h-12 flex-1 rounded-xl" disabled={busy} onClick={() => { if (!dirty || window.confirm("Porzucić niezapisane zmiany?")) close(); }}>Anuluj</Button><Button type="submit" form="mpe-service-form" className="h-12 flex-[2] rounded-xl" disabled={busy}><Save /> {busy ? "Zapisywanie…" : adding ? "Dodaj usługę" : "Zapisz zmiany"}</Button></div>}>
      {drawerError && <p role="alert" className="mb-4 text-sm text-red-400">{drawerError}</p>}
      {selected && <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-4"><div><p className="text-xs text-muted-foreground">Widoczność w katalogu</p><div className="mt-1.5"><Visibility active={selected.is_active} /></div></div><Button variant="outline" className="h-11 rounded-lg" disabled={busy || dirty} onClick={() => run(() => toggleServiceStatus(selected.id, selected.is_active), selected.is_active ? "Ukryto usługę." : "Pokazano usługę.")}>{selected.is_active ? <EyeOff /> : <Eye />}{selected.is_active ? "Ukryj" : "Pokaż"}</Button></div>}
      {adding && <p className="mb-4 rounded-lg border border-border bg-card p-3 text-sm text-muted-foreground">Nowa usługa zostanie od razu opublikowana w katalogu.</p>}
      <ServiceForm key={selection} initialData={selected} onSave={save} onCancel={close} formId="mpe-service-form" onDirtyChange={setDirty} onBusyChange={setFormBusy} />
      {selected && <div className="mt-5 border-t border-border pt-3"><Button variant="ghost" className="h-11 w-full justify-start text-red-400 hover:bg-red-500/10 hover:text-red-300" disabled={busy || dirty} onClick={() => { if (window.confirm(`Trwale usunąć usługę „${selected.title}”? Ukrycie jest odwracalne, usunięcie nie.`)) run(() => deleteService(selected.id), "Usunięto usługę.", true); }}><Trash2 /> Usuń usługę</Button>{dirty && <p className="mt-1 text-xs text-muted-foreground">Zapisz lub odrzuć zmiany, aby zmienić widoczność albo usunąć usługę.</p>}</div>}
    </AdminDrawer>}
  </section>;
}
