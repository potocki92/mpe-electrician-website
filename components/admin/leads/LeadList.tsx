"use client";

import { useState } from "react";
import { Search, Phone, Mail, CalendarDays, MapPin, Paperclip, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Lead } from "@/types/types";

interface LeadListProps {
  leads: Lead[];
  onStatusChange: (id: string, status: string) => Promise<void>;
}
const statuses = [
  { value: "new", label: "Nowe", color: "text-yellow-400 bg-yellow-500/10" },
  { value: "contacted", label: "Skontaktowano", color: "text-blue-400 bg-blue-500/10" },
  { value: "completed", label: "Zakończone", color: "text-emerald-400 bg-emerald-500/10" },
  { value: "archived", label: "Archiwum", color: "text-muted-foreground bg-muted" },
];
const timelines = { asap: "Jak najszybciej", this_month: "W tym miesiącu", flexible: "Elastycznie", quote_only: "Tylko wycena" };
const date = (value: string) => new Date(value).toLocaleDateString("pl-PL");

export function LeadList({ leads, onStatusChange }: LeadListProps) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("active");
  const [pending, setPending] = useState<string | null>(null);
  const [error, setError] = useState("");
  const search = query.trim().toLocaleLowerCase("pl");
  const visible = leads.filter(lead => {
    if (filter === "active" ? lead.status === "archived" : lead.status !== filter) return false;
    return !search || [lead.name, lead.email, lead.phone, lead.location, ...(lead.service_names ?? lead.service_type)].some(v => (v ?? "").toLocaleLowerCase("pl").includes(search));
  });
  async function changeStatus(id: string, status: string) {
    if (pending) return;
    setPending(id);
    setError("");
    try { await onStatusChange(id, status); }
    catch { setError("Nie udało się zmienić statusu. Spróbuj ponownie."); }
    finally { setPending(null); }
  }
  return (
    <section className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input className="pl-9 bg-card" aria-label="Szukaj zgłoszenia" placeholder="Szukaj klienta, telefonu, miejscowości…" value={query} onChange={e => setQuery(e.target.value)} />
        </div>
        <select aria-label="Filtr statusu" className="bg-card rounded-md border border-border px-3 h-10 text-sm" value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="active">Wszystkie aktywne</option>
          {statuses.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </div>
      {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
      <p className="text-xs text-muted-foreground">{visible.length} zgłoszeń</p>
      {!visible.length && <div className="rounded-xl bg-card border border-dashed border-border p-8 text-center text-sm text-muted-foreground">Brak zgłoszeń pasujących do filtra.</div>}
      {visible.map(lead => {
        const status = statuses.find(s => s.value === lead.status) ?? statuses[0];
        return (
          <details key={lead.id} className="group rounded-xl bg-card border border-border overflow-hidden">
            <summary className="cursor-pointer list-none p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
              <div className="flex-1 min-w-0">
                <div className="flex items-center flex-wrap gap-2">
                  <h3 className="font-semibold break-words">{lead.name}</h3>
                  <span className={"px-2 py-1 text-[11px] rounded-md font-medium " + status.color}>{status.label}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1 break-words">{(lead.service_names ?? lead.service_type).join(" · ") || "Brak wybranych usług"}</p>
                <p className="text-xs text-muted-foreground mt-1">{date(lead.created_at)}{lead.location ? " • " + lead.location : ""}</p>
              </div>
              <ChevronDown className="w-5 h-5 text-muted-foreground group-open:rotate-180 transition-transform" />
            </summary>
            <div className="border-t border-border p-4 sm:p-5 space-y-5">
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <a className="flex items-center gap-2 text-foreground hover:text-yellow-400 break-all" href={"tel:" + lead.phone}><Phone className="shrink-0 w-4 h-4 text-muted-foreground" /> {lead.phone}</a>
                <a className="flex items-center gap-2 text-foreground hover:text-yellow-400 break-all" href={"mailto:" + lead.email}><Mail className="shrink-0 w-4 h-4 text-muted-foreground" /> {lead.email}</a>
                {lead.location && <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-muted-foreground" />{lead.location}</p>}
                <p className="flex items-center gap-2"><CalendarDays className="w-4 h-4 text-muted-foreground" />{lead.preferred_date ? date(lead.preferred_date) : lead.timeline ? timelines[lead.timeline] : "Termin nieokreślony"}</p>
              </div>
              {lead.message && <div className="rounded-lg bg-background/50 p-3"><p className="text-xs text-muted-foreground mb-2">Wiadomość klienta</p><p className="text-sm whitespace-pre-wrap break-words">{lead.message}</p></div>}
              {lead.file_url && <Button asChild size="sm" variant="outline"><a href={"/admin/attachments/" + lead.id} target="_blank" rel="noreferrer"><Paperclip className="w-4 h-4 mr-2" /> Otwórz załącznik</a></Button>}
              <div className="flex flex-wrap gap-2 items-center pt-3 border-t border-border">
                <label htmlFor={"status-" + lead.id} className="text-sm text-muted-foreground">Zmień status</label>
                <select id={"status-" + lead.id} className="rounded-md border border-border h-9 px-3 bg-background text-sm" value={lead.status} disabled={pending !== null} onChange={e => void changeStatus(lead.id, e.target.value)}>
                  {statuses.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
                {pending === lead.id && <span className="text-xs text-muted-foreground">Zapisywanie…</span>}
              </div>
            </div>
          </details>
        );
      })}
    </section>
  );
}
