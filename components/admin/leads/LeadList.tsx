"use client";

import {findDuplicates,pair,type Pair} from "@/lib/contact/duplicates";
import {createClient} from "@/lib/supabase/client";
import {Copy} from "lucide-react";
import { Reminder } from "../Reminder";
import { useEffect, useMemo, useState } from "react";
import { createLeadSearch } from "@/lib/contact/lead-search";
import { FileText, Search, Phone, Mail, CalendarDays, MapPin, Paperclip, ChevronRight, MessageSquare, Trash2, RotateCcw, Inbox, Archive, CheckCircle2, Hourglass, XCircle, UserRound, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AdminDrawer } from "@/components/admin/AdminDrawer";
import { LeadReplyComposer } from "./LeadReplyComposer";
import { deleteLead, setLeadTrashed } from "@/lib/supabase/admin-queries";
import type { Lead } from "@/types/domain";

interface LeadListProps { leads: Lead[]; onStatusChange: (id: string, status: string) => Promise<void>; onMutation: () => Promise<void>; }
const statuses = [
  { value: "new", label: "Nowe", color: "text-yellow-300 bg-yellow-500/10", icon: MessageSquare },
  { value: "pending", label: "Oczekujące", color: "text-orange-300 bg-orange-500/10", icon: Hourglass },
  { value: "contacted", label: "W kontakcie", color: "text-sky-300 bg-sky-500/10", icon: Phone },
  { value: "completed", label: "Zakończone", color: "text-emerald-300 bg-emerald-500/10", icon: CheckCircle2 },
  { value: "rejected", label: "Odrzucone", color: "text-rose-300 bg-rose-500/10", icon: XCircle },
  { value: "archived", label: "Archiwum", color: "text-muted-foreground bg-muted", icon: Archive },
] as const;
const filters = [{ value: "active", label: "Wszystkie", icon: Inbox }, {value:"duplicates",label:"Podobne",icon:Copy}, ...statuses, { value: "trash", label: "Kosz", icon: Trash2 }] as const;
const timelines = { asap: "Jak najszybciej", this_month: "W tym miesiącu", flexible: "Elastycznie", quote_only: "Tylko wycena" };
const date = (v: string) => v ? new Date(v).toLocaleDateString("pl-PL", { timeZone: "Europe/Warsaw" }) : "—";
const dateTime = (v: string) => new Date(v).toLocaleString("pl-PL", { timeZone: "Europe/Warsaw", dateStyle: "medium", timeStyle: "short" });
const servicesOf = (lead: Lead) => lead.service_names ?? lead.service_type ?? [];
const matchesFilter = (lead: Lead, filter: string) => filter === "trash" ? !!lead.deleted_at : !lead.deleted_at && (filter === "active" ? lead.status !== "archived" : lead.status === filter);
function StatusPill({ lead }: { lead: Lead }) {
  const status = statuses.find(s => s.value === lead.status);
  return <span className={"inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium whitespace-nowrap " + (lead.deleted_at ? "bg-muted text-muted-foreground" : status?.color ?? "bg-muted text-muted-foreground")}>
    <span className="size-1.5 rounded-full bg-current" />{lead.deleted_at ? "W koszu" : status?.label ?? lead.status}
  </span>;
}
function Info({ icon: Icon, label, value, href }: { icon: typeof Phone; label: string; value: string; href?: string }) {
  return <div className="flex min-w-0 items-start gap-3">
    <div className="grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-background"><Icon className="size-4 text-muted-foreground" /></div>
    <div className="min-w-0 flex-1"><p className="text-[11px] font-medium text-muted-foreground">{label}</p>
      {href ? <a href={href} className="block break-all text-sm font-medium hover:text-primary">{value}</a> : <p className="break-words text-sm font-medium">{value}</p>}
    </div>
  </div>;
}

export function LeadList({ leads, onStatusChange, onMutation }: LeadListProps) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("active");
  const [sort, setSort] = useState("recent");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [drawerSession, setDrawerSession] = useState(0);
  const [view, setView] = useState<"details" | "reply">("details");
  const [replyStarted, setReplyStarted] = useState(false);
  const [replyDirty, setReplyDirty] = useState(false);
  const [replyBusy, setReplyBusy] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [drawerError, setDrawerError] = useState("");
  const selected = leads.find(l => l.id === selectedId);
  const blocked = pending || replyBusy;
  const [ignored,setIgnored]=useState<Pair[]>([]);
  useEffect(()=>{
    let live=true;
    void (async()=>{
      const pairs:Pair[]=[];
      for(let offset=0;;offset+=500){
        const {data,error}=await createClient().from("mpe_distinct_leads").select("first_id,second_id")
          .order("first_id").order("second_id").range(offset,offset+499);
        if(!live)return;
        if(error){setError("Nie udało się odczytać oznaczeń podobnych zgłoszeń.");return;}
        pairs.push(...data);
        if(data.length<500)break;
      }
      setIgnored(pairs);
    })();
    return ()=>{live=false;};
  },[]);
  const related=useMemo(()=>findDuplicates(leads,ignored),[leads,ignored]);
  const similar=(id:string)=>related.get(id)?.some(m=>!m.dismissed)??false;
  const counts=Object.fromEntries(filters.map(f=>[f.value,leads.filter(l=>f.value==="duplicates"?similar(l.id):matchesFilter(l,f.value)).length]));
  async function distinguish(other:string,restore:boolean){
    if(!selected||blocked)return;
    const row=pair(selected.id,other);
    setPending(true);setDrawerError("");
    try{
      const table=createClient().from("mpe_distinct_leads");
      const {error}=await (restore?table.delete().match(row):table.insert(row));
      if(error&&error.code!=="23505")throw error;
      setIgnored(old=>restore?old.filter(p=>p.first_id!==row.first_id||p.second_id!==row.second_id):[...old,row]);
    }catch{setDrawerError("Nie udało się zapisać oznaczenia.");}finally{setPending(false);}
  }
  const visible = useMemo(() => {
    const matchesSearch = createLeadSearch(query);
    return leads.filter(l => (filter==="duplicates"?related.get(l.id)?.some(m=>!m.dismissed):matchesFilter(l, filter)) &&
      matchesSearch(l.phone, [l.name, l.email, l.location, l.message, ...servicesOf(l)]))
      .sort((a, b) => sort === "oldest" ? a.created_at.localeCompare(b.created_at) : sort === "name" ? a.name.localeCompare(b.name, "pl") : b.created_at.localeCompare(a.created_at));
  }, [leads, query, filter, sort, related]);
  const openLead = (id: string) => {
    setSelectedId(id); setDrawerSession(n => n + 1); setOpen(true); setView("details"); setReplyStarted(false); setReplyDirty(false); setReplyBusy(false); setDrawerError(""); setFeedback(""); setError("");
  };
  useEffect(() => {
    const params=new URLSearchParams(location.search);
    const id=params.get("lead");
    if(!id || !leads.some(l=>l.id===id)) return;
    openLead(id);
    history.replaceState(history.state,"","/admin?view=leads");
  },[leads]);
  const reply = () => { setReplyStarted(true); setView("reply"); };
  const mutate = async (action: () => Promise<unknown>, message: string, close = false) => {
    if (blocked) return;
    setPending(true); setDrawerError(""); setError(""); setFeedback("");
    let saved = false;
    try { await action(); saved = true; await onMutation(); setFeedback(message); if (close) { setOpen(false); setReplyDirty(false); } }
    catch { const msg = saved ? "Zmiana została zapisana, ale nie udało się odświeżyć danych. Odśwież panel." : "Nie udało się zapisać zmiany. Spróbuj ponownie."; setDrawerError(msg); setError(msg); if (saved && close) setOpen(false); }
    finally { setPending(false); }
  };

  return <section className="space-y-4">
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div><h2 className="text-xl font-semibold tracking-tight">Skrzynka zgłoszeń</h2><p className="mt-1 text-sm text-muted-foreground">Zapytania z formularza kontaktowego</p></div>
    </div>
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="flex gap-1 overflow-x-auto border-b border-border px-3 py-2 sm:px-4" aria-label="Filtr zgłoszeń">
        {filters.map(({ value, label, icon: Icon }) => <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)} className={"inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-primary sm:text-sm " + (filter === value ? "bg-primary/15 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>
          <Icon className="size-4" />{label}<span className="rounded-md bg-background/70 px-1.5 py-0.5 tabular-nums">{counts[value]}</span>
        </button>)}
      </div>
      <div className="flex flex-col gap-2 border-b border-border p-3 sm:flex-row sm:p-4">
        <div className="relative min-w-0 flex-1"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><Input className="h-11 bg-background pl-9" aria-label="Szukaj zgłoszenia" placeholder="Szukaj klienta, usługi lub wiadomości…" value={query} onChange={e => setQuery(e.target.value)} /></div>
        <select aria-label="Sortowanie zgłoszeń" className="h-11 rounded-lg border border-border bg-background px-3 text-sm text-foreground" value={sort} onChange={e => setSort(e.target.value)}><option value="recent">Od najnowszych</option><option value="oldest">Od najstarszych</option><option value="name">Imię i nazwisko A–Z</option></select>
      </div>
      {filter === "trash" && <p className="border-b border-border px-4 py-3 text-xs text-muted-foreground">Kosz zachowuje status i historię. Trwale można usuwać zgłoszenia bez załączników.</p>}
      {error && <p role="alert" className="px-4 py-3 text-sm text-red-400">{error}</p>}
      {feedback && <p role="status" className="px-4 py-3 text-sm text-emerald-400">{feedback}</p>}
      <div className="flex items-center justify-between bg-background/30 px-4 py-2.5 text-xs text-muted-foreground"><span>{visible.length} zgłoszeń</span><span className="hidden sm:inline">Data • Status</span></div>
      {!visible.length && <div className="grid justify-items-center gap-2 px-4 py-14 text-center"><div className="grid size-12 place-items-center rounded-2xl bg-muted"><Inbox className="size-6 text-muted-foreground" /></div><p className="font-medium">Brak zgłoszeń</p><p className="text-sm text-muted-foreground">{query ? "Spróbuj zmienić wyszukiwanie." : "Nie ma zgłoszeń w tej kategorii."}</p></div>}
      <ul className="divide-y divide-border">
        {visible.map(lead => <li key={lead.id}>
          <button type="button" aria-haspopup="dialog" onClick={() => openLead(lead.id)} className="group grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 py-4 text-left transition-colors hover:bg-white/[0.035] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-primary sm:gap-4 sm:px-5">
            <span aria-hidden className={"grid size-11 shrink-0 place-items-center rounded-xl text-sm font-semibold " + (lead.status === "new" && !lead.deleted_at ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground")}>{(lead.name || "?").trim().split(/\s+/).slice(0, 2).map(s => s[0]?.toUpperCase()).join("")}</span>
            <div className="min-w-0 space-y-1">
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-semibold"><span className="break-words">{lead.name}</span>{similar(lead.id)&&<span className="rounded-full bg-amber-400/10 px-2 py-1 text-[11px] text-amber-300">Podobne zgłoszenie</span>}{lead.file_url && <Paperclip aria-label="Załącznik" className="size-3.5 text-muted-foreground" />}<span className="sm:hidden"><StatusPill lead={lead} /></span></p>
              <p className="truncate text-sm text-muted-foreground">{servicesOf(lead).join(" · ") || "Brak wybranych usług"}</p>
              <p className="truncate text-xs text-muted-foreground">{lead.message || lead.location || lead.email}</p>
              <p className="text-[11px] text-muted-foreground sm:hidden">{date(lead.created_at)}{lead.location ? " · " + lead.location : ""}</p>
            </div>
            <div className="flex items-center gap-4"><div className="hidden min-w-24 flex-col items-end gap-1.5 sm:flex"><StatusPill lead={lead} /><span className="text-xs text-muted-foreground tabular-nums">{date(lead.created_at)}</span></div><ChevronRight className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" /></div>
          </button>
        </li>)}
      </ul>
    </div>
    {selected && <AdminDrawer key={drawerSession} open={open} onClose={() => setOpen(false)} title={selected.name || "Zgłoszenie klienta"}
      description={`Zgłoszenie • ${dateTime(selected.created_at)}`} busy={blocked} dirty={replyDirty} scrollKey={view}
      navigation={!selected.deleted_at && <div className="flex rounded-xl border border-border bg-background p-1">
        <button type="button" aria-pressed={view === "details"} onClick={() => setView("details")} className={"flex min-h-10 flex-1 items-center justify-center gap-2 rounded-lg text-sm font-medium " + (view === "details" ? "bg-muted text-foreground" : "text-muted-foreground")}><UserRound className="size-4" /> Szczegóły</button>
        <button type="button" aria-pressed={view === "reply"} onClick={reply} className={"flex min-h-10 flex-1 items-center justify-center gap-2 rounded-lg text-sm font-medium " + (view === "reply" ? "bg-muted text-foreground" : "text-muted-foreground")}><Mail className="size-4" /> Korespondencja</button>
      </div>}
      footer={selected.deleted_at ? <Button className="h-12 w-full rounded-xl" disabled={blocked} onClick={() => void mutate(() => setLeadTrashed(selected.id, false), "Przywrócono zgłoszenie.", true)}><RotateCcw /> Przywróć zgłoszenie</Button> :
        view === "details" ? <Button className="h-12 w-full rounded-xl" disabled={blocked} onClick={reply}><Mail /> Odpowiedz klientowi <ArrowUpRight className="ml-auto" /></Button> : <Button variant="outline" className="h-11 w-full rounded-xl" disabled={blocked} onClick={() => setView("details")}>Wróć do szczegółów</Button>}>
      {drawerError && <p role="alert" className="mb-4 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">{drawerError}</p>}
      {feedback && <p role="status" className="mb-4 text-sm text-emerald-400">{feedback}</p>}
      <div hidden={view !== "details"} className="space-y-5">
        {!selected.deleted_at && <Button asChild variant="outline" className="w-full"><a href={"/admin?view=projects&from="+selected.id}>Klient i projekt →</a></Button>}
        {related.has(selected.id)&&<details open={similar(selected.id)} className="rounded-xl border border-amber-400/30 p-3 text-sm">
          <summary className="cursor-pointer font-semibold text-amber-300">{similar(selected.id)?"Możliwy duplikat":"Oznaczone jako osobne"}</summary>
          <p className="my-2 text-xs text-muted-foreground">Ten sam kontakt w ciągu 7 dni lub ten sam kontakt i opis w ciągu 90 dni. Oba zgłoszenia pozostają w bazie.</p>
          {related.get(selected.id)?.map(m=><div key={m.lead.id} className="space-y-2 border-t py-3">
            <p className="break-words font-medium">{m.lead.name} · {dateTime(m.lead.created_at)}</p>
            <p className="text-xs text-muted-foreground">Zgodność • {m.reason}</p>
            <p className="line-clamp-3 break-words">{m.lead.message||servicesOf(m.lead).join(", ")}</p>
            <div className="flex flex-wrap gap-2"><Button variant="outline" disabled={blocked||replyDirty} onClick={()=>openLead(m.lead.id)}>Otwórz</Button>
              <Button variant="ghost" disabled={blocked} onClick={()=>distinguish(m.lead.id,m.dismissed)}>{m.dismissed?"Cofnij oznaczenie":"To osobne sprawy"}</Button></div>
          </div>)}
        </details>}
        {!selected.deleted_at && <div className="grid grid-cols-3 gap-2">
          {([["termin","Termin",CalendarDays],["wycena","Wycena",FileText],["historia","Historia",MessageSquare]] as const).map(([v,label,Icon])=>
            <button type="button" disabled={blocked||replyDirty} key={v} onClick={()=>location.assign("/admin/kalendarz?lead="+selected.id+"&view="+v)}
              className="flex min-h-16 flex-col items-center justify-center gap-1 rounded-xl border bg-card text-sm font-medium hover:border-primary disabled:opacity-50"><Icon className="size-4 text-primary"/>{label}</button>)}
        </div>}
        {!selected.deleted_at && <Reminder key={selected.id} lead={selected.id}/>}
        <div className="flex items-center justify-between gap-2 rounded-xl border border-border bg-card p-4"><div><p className="text-xs text-muted-foreground">Status zgłoszenia</p><div className="mt-1.5"><StatusPill lead={selected} /></div></div>{!selected.deleted_at && <select aria-label="Zmień status zgłoszenia" className="h-11 max-w-[52%] rounded-lg border border-border bg-background px-2 text-sm" value={selected.status} disabled={blocked} onChange={e => { const value = e.target.value; void mutate(() => onStatusChange(selected.id, value), "Zmieniono status."); }}>
          {!statuses.some(s => s.value === selected.status) && <option value={selected.status}>{selected.status}</option>}{statuses.filter(s => s.value === selected.status || !["pending", "rejected"].includes(s.value)).map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>}</div>
        <section className="rounded-xl border border-border bg-card p-4 sm:p-5 space-y-4"><h3 className="text-sm font-semibold">Dane kontaktowe</h3>
          <Info icon={Phone} label="Telefon" value={selected.phone || "Nie podano"} href={selected.phone ? "tel:" + selected.phone.replace(/[^\d+]/g, "") : undefined} />
          <Info icon={Mail} label="E-mail" value={selected.email || "Nie podano"} href={selected.email ? "mailto:" + encodeURIComponent(selected.email) : undefined} />
          <Info icon={MapPin} label="Miejscowość" value={selected.location || "Nie podano"} />
          <Info icon={CalendarDays} label="Planowany termin" value={selected.preferred_date ? date(selected.preferred_date) : selected.timeline ? timelines[selected.timeline] : "Nieokreślony"} />
          {selected.client_type && <Info icon={UserRound} label="Typ klienta" value={selected.client_type === "business" ? "Firma" : "Osoba prywatna"} />}
        </section>
        <section className="rounded-xl border border-border bg-card p-4 sm:p-5"><h3 className="mb-3 text-sm font-semibold">Wybrane usługi</h3><div className="flex flex-wrap gap-2">{servicesOf(selected).length ? servicesOf(selected).map((service, i) => <span key={i} className="max-w-full break-words rounded-lg border border-border bg-background px-3 py-2 text-sm">{service}</span>) : <p className="text-sm text-muted-foreground">Nie wybrano usług</p>}</div></section>
        <section className="rounded-xl border border-border bg-card p-4 sm:p-5"><h3 className="mb-3 text-sm font-semibold">Wiadomość klienta</h3><p className="whitespace-pre-wrap break-words text-sm leading-6">{selected.message || "Brak dodatkowej wiadomości."}</p>
          {selected.file_url && <Button asChild variant="outline" className="mt-4 h-11 w-full justify-start rounded-lg"><a href={"/admin/attachments/" + selected.id} target="_blank" rel="noreferrer"><Paperclip /> Otwórz załącznik <ArrowUpRight className="ml-auto" /></a></Button>}
        </section>
        <div className="border-t border-border pt-3">
          {selected.deleted_at ? !selected.file_url ? <Button variant="ghost" className="h-11 w-full justify-start text-red-400 hover:bg-red-500/10 hover:text-red-300" disabled={blocked} onClick={() => { if (window.confirm("Trwale usunąć zgłoszenie, prywatne zdjęcia, wyceny, terminy i całą historię? Nie można tego cofnąć.")) void mutate(() => deleteLead(selected.id), "Trwale usunięto zgłoszenie.", true); }}><Trash2 /> Usuń trwale</Button> : <p className="text-xs text-muted-foreground">Zgłoszenie z załącznikiem można przywrócić, ale nie trwale usunąć.</p> : <Button variant="ghost" className="h-11 w-full justify-start text-red-400 hover:bg-red-500/10 hover:text-red-300" disabled={blocked || replyDirty} onClick={() => { if (window.confirm("Przenieść zgłoszenie do kosza? Zaplanowane terminy i przypomnienia zostaną anulowane. Przywrócenie zgłoszenia ich nie wznowi.")) void mutate(() => setLeadTrashed(selected.id, true), "Przeniesiono zgłoszenie do kosza.", true); }}><Trash2 /> Przenieś do kosza</Button>}
          {pending && <p role="status" className="mt-2 text-xs text-muted-foreground">Zapisywanie…</p>}
        </div>
      </div>
      {replyStarted && !selected.deleted_at && <div hidden={view !== "reply"}><LeadReplyComposer key={selected.id} lead={selected} onMutation={onMutation} onDirtyChange={setReplyDirty} onBusyChange={setReplyBusy} /></div>}
    </AdminDrawer>}
  </section>;
}
