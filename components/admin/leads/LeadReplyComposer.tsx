"use client";

import { useState,useEffect,useCallback,useRef } from "react";
import { Mail, Send, Save, Copy, Check, Trash2, Plus, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { listLeadReplies, saveLeadDraft, removeLeadDraft, markReplyManuallySent, type LeadReply } from "@/lib/supabase/reply-queries";
import type {Lead} from "@/types/domain";

const statusNames={draft:"Szkic",sending:"W trakcie wysyłania",sent_provider:"Przyjęta przez dostawcę",sent_manual:"Wysłana (potwierdzono ręcznie)",unknown:"Wysyłka niepotwierdzona"};
const subjectDefault="Re: Zapytanie do MPE Instalacje Elektryczne";
const templates=[
  {label:"Pierwszy kontakt",body:"Dzień dobry,\n\ndziękuję za przesłane zgłoszenie. Chętnie omówię szczegóły planowanej instalacji i możliwy zakres współpracy. Proszę o informację, kiedy możemy porozmawiać.\n\nPozdrawiam,\nMateusz Potocki\nMPE Instalacje Elektryczne"},
  {label:"Dodatkowe informacje",body:"Dzień dobry,\n\naby przygotować wycenę, proszę o przesłanie dodatkowych informacji dotyczących zakresu prac, lokalizacji i planowanego terminu realizacji. Jeśli posiadają Państwo projekt instalacji lub zdjęcia, również będą pomocne.\n\nPozdrawiam,\nMateusz Potocki\nMPE Instalacje Elektryczne"},
  {label:"Termin rozmowy",body:"Dzień dobry,\n\ndziękuję za wiadomość. Proszę o wskazanie dogodnego terminu rozmowy, podczas której ustalimy szczegóły i dalsze kroki.\n\nPozdrawiam,\nMateusz Potocki\nMPE Instalacje Elektryczne"},
];
const validEmail=(s:string)=>/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(s);
const time=(s:string)=>new Date(s).toLocaleString("pl-PL",{timeZone:"Europe/Warsaw",dateStyle:"short",timeStyle:"short"});

export function LeadReplyComposer({lead,onMutation,onDirtyChange,onBusyChange}:{lead:Lead;onMutation:()=>Promise<void>;onDirtyChange?:(dirty:boolean)=>void;onBusyChange?:(busy:boolean)=>void}) {
  const [history,setHistory]=useState<LeadReply[]>([]);
  const [draftId,setDraftId]=useState<string|undefined>();
  const [subject,setSubject]=useState(subjectDefault);
  const [body,setBody]=useState("");
  const [baseline,setBaseline]=useState({subject:subjectDefault,body:""});
  const dirty=subject!==baseline.subject||body!==baseline.body;
  const [configured,setConfigured]=useState(false);
  const [manual,setBusy]=useState(false);
  const [saving,setSaving]=useState(false);
  const writing=useRef(false);
  const [savedAt,setSavedAt]=useState("");
  const busy=manual||saving;
  const [loading,setLoading]=useState(true);
  const [feedback,setFeedback]=useState("");
  const [error,setError]=useState("");
  const refresh=useCallback(async()=>{setHistory(await listLeadReplies(lead.id));},[lead.id]);
  useEffect(()=>{
    let active=true;
    Promise.all([listLeadReplies(lead.id),fetch("/api/admin/replies/send",{cache:"no-store"}).then(r=>r.ok?r.json():{configured:false}).catch(()=>({configured:false}))])
      .then(([rows,config])=>{if(active){setHistory(rows);setConfigured(Boolean(config.configured));}})
      .catch(()=>{if(active)setError("Nie udało się wczytać historii korespondencji.");})
      .finally(()=>{if(active)setLoading(false);});
    return()=>{active=false;};
  },[lead.id]);
  useEffect(()=>{onDirtyChange?.(dirty);},[dirty,onDirtyChange]);
  useEffect(()=>{onBusyChange?.(busy);},[busy,onBusyChange]);
  const canWrite=Boolean(subject.trim() && body.trim() && !/[\r\n]/.test(subject));
  useEffect(()=>{
    if(!dirty || !canWrite || manual || loading) return;
    const persist=async()=>{
      if(writing.current) return;
      writing.current=true;
      setSaving(true);setError("");setFeedback("");
      try {
        const draft=await saveLeadDraft(lead.id,subject,body,draftId);
        setDraftId(draft.id);
        // Keep typing uninterrupted. Never replace edits made during the request.
        setBaseline({subject,body});
        setHistory(rows=>[draft,...rows.filter(row=>row.id!==draft.id)]);
        setSavedAt(new Date().toLocaleTimeString("pl-PL",{hour:"2-digit",minute:"2-digit"}));
      } catch {
        setError("Nie udało się zapisać szkicu. Twoja treść jest nadal w edytorze. Kliknij „Zapisz szkic”.");
      } finally {writing.current=false;setSaving(false);}
    };
    const timer=window.setTimeout(persist,1200);
    const hide=()=>{if(document.hidden) void persist();};
    document.addEventListener("visibilitychange",hide);
    return ()=>{window.clearTimeout(timer);document.removeEventListener("visibilitychange",hide);};
  },[dirty,canWrite,manual,loading,lead.id,subject,body,draftId,baseline]);
  const run=async(action:()=>Promise<void>)=>{
    if(busy||writing.current)return;
    setSavedAt("");setBusy(true);setError("");setFeedback("");
    try{await action();}catch(err){setError(err instanceof Error?err.message:"Nie udało się zapisać zmiany.");}
    finally{setBusy(false);}
  };
  const save=async()=>{
    if(!canWrite)throw new Error("Wpisz temat i treść wiadomości.");
    const draft=await saveLeadDraft(lead.id,subject,body,draftId);
    setDraftId(draft.id);setSubject(draft.subject);setBody(draft.body);setBaseline({subject:draft.subject,body:draft.body});await refresh();return draft;
  };
  const reset=()=>{setSavedAt("");setDraftId(undefined);setSubject(subjectDefault);setBody("");setBaseline({subject:subjectDefault,body:""});};
  const openMail=()=>run(async()=>{
    if(!validEmail(lead.email))throw new Error("Nieprawidłowy adres e-mail klienta.");
    const draft=await save();
    const address=lead.email.split("@").map(encodeURIComponent).join("@");
    const link="mailto:"+address+"?subject="+encodeURIComponent(draft.subject)+"&body="+encodeURIComponent(draft.body);
    if(link.length>7000)throw new Error("Treść jest za długa do automatycznego otwarcia poczty. Skopiuj temat i treść; szkic zapisano.");
    setFeedback("Otwarto program pocztowy. Po faktycznym wysłaniu potwierdź to w historii poniżej.");
    window.location.href=link;
  });
  const directSend=()=>{
    if(!window.confirm("Wysłać tę wiadomość e-mail do "+lead.email+"?"))return;
    void run(async()=>{
      const draft=await save();
      const response=await fetch("/api/admin/replies/send",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({replyId:draft.id})});
      const data=await response.json().catch(()=>({}));
      await refresh();
      if(!response.ok || !data.success)throw new Error(data.error||"Nie udało się potwierdzić wysyłki.");
      reset();setFeedback("Dostawca poczty przyjął wiadomość. "+(data.statusUpdated?"":"Status zgłoszenia trzeba zaktualizować ręcznie."));
      await onMutation();
    });
  };
  const manualSent=(draft:LeadReply)=>{
    if(!window.confirm("Potwierdzasz, że ta wiadomość została już wysłana z Twojej poczty?"))return;
    void run(async()=>{const result=await markReplyManuallySent(lead.id,draft.id);if(draftId===draft.id)reset();await refresh();await onMutation();setFeedback(result.statusUpdated?"Zapisano potwierdzenie wysłania.":"Zapisano wysłanie, ale status zgłoszenia wymaga ręcznej aktualizacji.");});
  };
  return <section className="space-y-5">
    <div className="flex items-start justify-between gap-3">
      <div><h4 className="font-semibold flex items-center gap-2"><Mail className="h-4 w-4 text-primary"/>Odpowiedź do klienta</h4><p className="text-xs text-muted-foreground mt-1 break-all">Do: {lead.email}</p></div>
      <Button variant="ghost" size="sm" onClick={()=>{if(!dirty||window.confirm("Porzucić niezapisane zmiany w szkicu?"))reset();}} disabled={busy}><Plus className="h-4 w-4 mr-1"/>Nowy szkic</Button>
    </div>
    {!configured && <div className="flex gap-2 text-xs text-amber-400 bg-amber-400/5 border border-amber-400/20 rounded-lg p-3"><AlertCircle className="h-4 w-4 shrink-0"/>Poczta bezpośrednia wymaga zweryfikowanego nadawcy. Na razie możesz przygotować odpowiedź i wysłać ją z własnego Gmaila lub programu pocztowego.</div>}
    <div className="flex flex-wrap gap-2">{templates.map(t=><Button key={t.label} type="button" size="sm" variant="outline" disabled={busy} onClick={()=>{if(!body.trim()||window.confirm("Zastąpić treść wybranym szablonem?"))setBody(t.body);}}>{t.label}</Button>)}</div>
    <div className="space-y-2"><label className="text-sm font-medium" htmlFor={"subject-"+lead.id}>Temat</label><Input id={"subject-"+lead.id} maxLength={200} disabled={manual} value={subject} onChange={e=>setSubject(e.target.value)}/></div>
    <div className="space-y-2"><label className="text-sm font-medium" htmlFor={"message-"+lead.id}>Wiadomość</label><textarea id={"message-"+lead.id} maxLength={10000} rows={7} disabled={manual} value={body} onChange={e=>setBody(e.target.value)} className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm leading-6 resize-y" placeholder="Napisz odpowiedź…"/></div>
    <div className="flex flex-wrap gap-2">
      <Button size="lg" variant="outline" disabled={busy||!canWrite} onClick={()=>void run(async()=>{await save();setFeedback("Zapisano szkic.");})}><Save className="h-4 w-4 mr-1"/>Zapisz szkic</Button>
      <Button size="lg" variant={configured?"outline":"default"} disabled={busy||!canWrite||!validEmail(lead.email)} onClick={openMail}><Mail className="h-4 w-4 mr-1"/>Otwórz pocztę</Button>
      {configured && <Button size="lg" disabled={busy||!canWrite||!validEmail(lead.email)} onClick={directSend}><Send className="h-4 w-4 mr-1"/>Wyślij e-mail</Button>}
      <Button size="sm" variant="ghost" disabled={!canWrite||busy} onClick={()=>void run(async()=>{await navigator.clipboard.writeText(subject+"\n\n"+body);setFeedback("Skopiowano temat i treść.");})}><Copy className="h-4 w-4 mr-1"/>Kopiuj</Button>
    </div>
    {!busy&&!error&&dirty&&canWrite&&<p className="text-xs text-muted-foreground">Szkic zapisze się po krótkiej przerwie w pisaniu.</p>}
    {!busy&&!dirty&&savedAt&&<p role="status" className="text-xs text-emerald-400">Szkic zapisany automatycznie • {savedAt}</p>}
    {busy&&<p role="status" className="text-xs text-muted-foreground">Zapisywanie…</p>}
    {error&&<p role="alert" className="text-sm text-red-400">{error}</p>}
    {feedback&&<p role="status" className="text-sm text-emerald-400">{feedback}</p>}
    <div className="border-t border-border pt-4 space-y-3">
      <h5 className="font-medium text-sm">Historia korespondencji</h5>
      {loading?<p className="text-xs text-muted-foreground">Wczytywanie…</p>:!history.length?<p className="text-xs text-muted-foreground">Nie zapisano jeszcze odpowiedzi.</p>:history.map(item=><div key={item.id} className="rounded-lg border border-border p-3 space-y-2 bg-card">
        <div className="flex flex-wrap justify-between gap-2"><p className="font-medium text-sm break-words">{item.subject}</p><span className={"rounded px-2 py-1 text-[10px] "+(item.state.startsWith("sent")?"bg-emerald-500/10 text-emerald-400":"bg-muted text-muted-foreground")}>{statusNames[item.state]}</span></div>
        <p className="text-xs text-muted-foreground">{time(item.sent_at||item.created_at)}</p><p className="text-sm whitespace-pre-wrap break-words max-h-48 overflow-auto">{item.body}</p>
        <div className="flex flex-wrap gap-2">
          {item.state==="draft"&&<><Button variant="outline" size="sm" disabled={busy} onClick={()=>{if(dirty&&!window.confirm("Porzucić niezapisane zmiany w szkicu?"))return;setSavedAt("");setDraftId(item.id);setSubject(item.subject);setBody(item.body);setBaseline({subject:item.subject,body:item.body});}} >Edytuj</Button>
          <Button variant="ghost" size="sm" disabled={busy} className="text-red-400" onClick={()=>{if(window.confirm("Usunąć ten szkic?"))void run(async()=>{await removeLeadDraft(lead.id,item.id);if(draftId===item.id)reset();await refresh();});}}><Trash2 className="h-4 w-4 mr-1"/>Usuń szkic</Button></>}
          {(item.state==="draft"||item.state==="unknown")&&<Button variant="outline" size="sm" disabled={busy} onClick={()=>manualSent(item)}><Check className="h-4 w-4 mr-1"/>Potwierdź wysłanie</Button>}
        </div>
      </div>)}
    </div>
  </section>;
}

