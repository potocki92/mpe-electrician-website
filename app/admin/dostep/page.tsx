"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {ScanFace,KeyRound,RefreshCw} from "lucide-react";
import {useAdminAuth} from "@/hooks/useAdminAuth";
import {AdminHeader} from "@/components/admin/AdminHeader";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {createClient} from "@/lib/supabase/client";
import {signInAdmin} from "@/lib/supabase/admin-queries";
import {call,enroll,supported,type Registration,type KeyRow} from "@/lib/auth/passkeys";

const time=(s:string)=>new Date(s).toLocaleString("pl-PL",{timeZone:"Europe/Warsaw",dateStyle:"short",timeStyle:"medium"});
const entities:Record<string,string>={mpe_hours:"Czas pracy",mpe_offers:"Linki do wycen",mpe_materials:"Baza materiałów i stawek",mpe_orders:"Rozliczenia",mpe_entries:"Wpłaty i wydatki",leads:"Zgłoszenia",lead_replies:"Korespondencja",services:"Usługi",mpe_jobs:"Kalendarz",mpe_history:"Historia klienta",mpe_quotes:"Wyceny",mpe_alerts:"Powiadomienia",mpe_devices:"Urządzenia",mpe_portfolio:"Realizacje",mpe_passkeys:"Klucze dostępu",mpe_distinct_leads:"Podobne zgłoszenia"};
const fields:Record<string,string>={started:"Start",stopped:"Koniec",closed_at:"Zamknięcie",expires_at:"Termin ważności",fingerprint:"Identyfikator linku",quote_id:"Wycena",rate:"Stawka",purchase:"Cena zakupu",margin:"Marża",unit:"Jednostka",booked:"Data operacji",amount:"Kwota",currency:"Waluta",paid:"Wpłacono",total:"Wartość",voided:"Anulowanie",order_id:"Rozliczenie",job_id:"Wizyta",deadline:"Termin płatności",label:"Nazwa klucza",status:"Status",state:"Stan",published:"Publikacja",is_active:"Aktywność",starts:"Początek",ends:"Koniec",number:"Numer",accepted_at:"Przyjęcie",done_at:"Wykonano",read_at:"Odczytano",due_at:"Termin",deleted_at:"Kosz",leads:"Zgłoszenia",reminders:"Przypomnienia",subject:"Temat",body:"Treść",message:"Wiadomość",name:"Nazwa",item_costs:"Koszty",title:"Tytuł",price:"Cena",last_used:"Użycie klucza",items:"Pozycje",photos:"Zdjęcia",description:"Opis",note:"Notatka",location:"Lokalizacja",phone:"Telefon",address:"Adres",category:"Kategoria",city:"Miejscowość",customer:"Klient",email:"E-mail",service_type:"Zakres",kind:"Rodzaj",first_id:"Pierwsze zgłoszenie",second_id:"Drugie zgłoszenie",registered_at:"Rejestracja"};
const states:Record<string,string>={accepted:"Zaakceptowano",declined:"Odrzucono",revoked:"Unieważniono",new:"Nowe",pending:"Oczekujące",contacted:"W kontakcie",completed:"Zakończone",rejected:"Odrzucone",archived:"Archiwum",planned:"Zaplanowano",done:"Wykonano",cancelled:"Anulowano",draft:"Szkic",sent_provider:"Wysłano",sent_manual:"Wysłano ręcznie",sending:"Wysyłanie",unknown:"Bez potwierdzenia"};
const actions={INSERT:"Dodano",UPDATE:"Zmieniono",DELETE:"Usunięto"};
type EventRow={id:number;actor:string;entity:string;action:keyof typeof actions;lead_id:string|null;at_time:string;fields:string[];subject:string;before_state:Record<string,unknown>|null;after_state:Record<string,unknown>|null};
function format(v:unknown){
  if(v==null)return "—";
  if(typeof v==="boolean")return v?"Tak":"Nie";
  const s=String(v);
  if(/^\d{4}-\d\d-\d\dT/.test(s))return /Z|[+-]\d\d:\d\d$/.test(s)?time(s):s.slice(0,16).replace("T"," ");
  return states[s]??s;
}
function History({revision}:{revision:number}){
  const [entity,setEntity]=useState("");
  const [action,setAction]=useState("");
  const [page,setPage]=useState(0);
  const [rows,setRows]=useState<EventRow[]>([]);
  const [retry,refresh]=useState(0);
  const [error,setError]=useState(false);
  const [busy,setBusy]=useState(true);
  useEffect(()=>{
    let live=true;
    setBusy(true);setError(false);
    let query=createClient().from("mpe_audit").select("*").order("at_time",{ascending:false}).order("id",{ascending:false});
    if(entity)query=query.eq("entity",entity);
    if(action)query=query.eq("action",action);
    void query.range(page*25,page*25+25).then(({data,error})=>{
      if(!live)return;
      setRows(data??[]);setError(!!error);setBusy(false);
    });
    return ()=>{live=false;};
  },[page,entity,action,retry,revision]);
  return <section className="space-y-4 rounded-2xl border bg-card p-4 sm:p-6">
    <div className="flex items-center justify-between"><h2 className="text-xl font-semibold">Dziennik zmian</h2><Button variant="outline" aria-label="Odśwież wpisy" onClick={()=>{setPage(0);refresh(x=>x+1);}}><RefreshCw/></Button></div>
    <p className="text-sm text-muted-foreground">Zmiany od wdrożenia dziennika. Czas polski. Wpisy nie zawierają treści wiadomości, notatek ani kluczy.</p>
    <div className="grid gap-2 sm:grid-cols-2">
      <select aria-label="Sekcja" className="min-w-0 rounded-xl border bg-background p-3" value={entity} onChange={e=>{setPage(0);setEntity(e.target.value);}}><option value="">Wszystkie sekcje</option>{Object.entries(entities).map(([v,t])=><option key={v} value={v}>{t}</option>)}</select>
      <select aria-label="Operacja" className="rounded-xl border bg-background p-3" value={action} onChange={e=>{setPage(0);setAction(e.target.value);}}><option value="">Wszystkie operacje</option>{Object.entries(actions).map(([v,t])=><option key={v} value={v}>{t}</option>)}</select>
    </div>
    {busy?<p>Ładowanie…</p>:error?<p role="alert">Nie udało się odczytać dziennika.</p>:!rows.length?<p>Brak wpisów.</p>:rows.slice(0,25).map(r=>
      <details className="rounded-xl border bg-background p-3 text-sm" key={r.id}>
        <summary className="cursor-pointer"><span className="font-semibold">{entities[r.entity]||r.entity} · {r.entity==="mpe_passkeys"&&r.action==="UPDATE"?"Użyto klucza":actions[r.action]}</span>
          <span className="mt-1 block text-xs text-muted-foreground">{time(r.at_time)} · {r.actor==="owner"?"Właściciel":"System"} · #{r.id}</span></summary>
        <div className="mt-3 space-y-2">
          {r.fields.map(k=><p key={k} className="break-words">{fields[k]||k}{(k in (r.before_state??{})||k in (r.after_state??{}))&&<span className="ml-2 text-muted-foreground">{format(r.before_state?.[k])} → {format(r.after_state?.[k])}</span>}</p>)}
          {!!r.subject&&<p className="break-all text-xs text-muted-foreground">ID wpisu źródłowego • {r.subject}</p>}
          {r.lead_id&&r.action!=="DELETE"&&<Link className="block text-primary" href={"/admin?lead="+r.lead_id}>Przejdź do zgłoszenia →</Link>}
        </div>
      </details>)}
    <div className="flex items-center justify-between"><Button variant="outline" disabled={!page||busy} onClick={()=>setPage(p=>p-1)}>Nowsze</Button><span>{page+1}</span><Button variant="outline" disabled={rows.length<=25||busy} onClick={()=>setPage(p=>p+1)}>Starsze</Button></div>
  </section>;
}
export default function Security(){
  const {user,isLoading,logout}=useAdminAuth();
  const [keys,setKeys]=useState<KeyRow[]>([]);
  const [password,setPassword]=useState("");
  const [label,setLabel]=useState("Mój telefon");
  const [ready,setReady]=useState<Registration>();
  const [enabled,enable]=useState(false);
  const [busy,lock]=useState(false);
  const [message,setMessage]=useState("");
  const [error,setError]=useState("");
  const [revision,reload]=useState(0);
  useEffect(()=>{
    if(!user||!supported())return;
    enable(true);
    let live=true;
    void call<{keys:KeyRow[]}>("list").then(r=>{if(live)setKeys(r.keys);}).catch(()=>{if(live)setError("Nie udało się odczytać listy kluczy.");});
    return ()=>{live=false;};
  },[user,revision]);
  async function manage(remove?:KeyRow){
    if(remove&&!confirm("Usunąć dostęp kluczem „"+remove.label+"”? Logowanie hasłem pozostanie dostępne."))return;
    lock(true);setMessage("");setError("");
    try{
      if(ready&&!remove){
        await enroll(ready,label.trim());
        setReady(undefined);reload(v=>v+1);setMessage("Klucz zapisany. Przy następnym logowaniu wybierz Face ID lub klucz dostępu.");
      }else{
        await signInAdmin(password);
        setPassword("");
        if(remove){await call("remove",{id:remove.id});reload(v=>v+1);setMessage("Usunięto klucz z MPE.");}
        else setReady(await call<Registration>("register"));
      }
    }catch{setError(ready?"Nie zapisano klucza. Sprawdź, czy klucz już istnieje, lub rozpocznij ponownie.":"Operacja nie powiodła się. Sprawdź hasło i połączenie.");setReady(undefined);}
    finally{lock(false);setPassword("");}
  }
  if(!user)return <div className="p-8">{isLoading?"Sprawdzam dostęp…":<Link href="/admin/login">Zaloguj się</Link>}</div>;
  return <div className="min-h-dvh bg-background"><AdminHeader onLogout={logout}/>
    <main className="mx-auto max-w-3xl space-y-5 px-4 py-6">
      <Link href="/admin" className="text-sm text-muted-foreground">← Panel MPE</Link>
      <h1 className="text-2xl font-bold">Dostęp i historia</h1>
      <fieldset disabled={busy} className="min-w-0 space-y-4 rounded-2xl border bg-card p-5">
        <h2 className="flex items-center gap-2 text-xl font-semibold"><ScanFace className="text-primary"/>Face ID i klucze dostępu</h2>
        <p className="text-sm text-muted-foreground">iPhone potwierdza tożsamość lokalnie. Dodaj klucz na zaufanym urządzeniu. Logowanie hasłem pozostaje dostępne.</p>
        {!enabled?<p>Użyj aktualnej przeglądarki na głównym adresie MPE.</p>:<>
          {!ready&&<label className="block text-sm">Potwierdź hasło przed dodaniem lub usunięciem klucza
            <Input className="mt-2 text-base" type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)}/></label>}
          <label className="block text-sm">Nazwa klucza<Input className="mt-2 text-base" maxLength={60} value={label} onChange={e=>setLabel(e.target.value)}/></label>
          <Button className="h-12 w-full" disabled={busy||(!ready&&!password)||!label.trim()} onClick={()=>manage()}><KeyRound/>{busy?"Proszę czekać…":ready?"Utwórz klucz na urządzeniu":"Dodaj klucz dostępu"}</Button>
          {ready&&<Button variant="ghost" onClick={()=>setReady(undefined)}>Anuluj</Button>}
          {keys.map(k=><div key={k.id} className="flex flex-wrap items-center justify-between gap-2 border-t pt-3">
            <div className="min-w-0"><p className="break-all font-medium">{k.label}</p><p className="text-xs text-muted-foreground">Dodano {time(k.created_at)} · {k.last_used?"Ostatnie użycie "+time(k.last_used):"Jeszcze nieużywany"}</p></div>
            <Button disabled={!password||!!ready} variant="outline" onClick={()=>manage(k)}>Usuń</Button>
          </div>)}
        </>}
        {message&&<p role="status" className="text-emerald-400">{message}</p>}
        {error&&<p role="alert" className="text-red-300">{error}</p>}
      </fieldset>
      <History revision={revision}/>
    </main>
  </div>;
}
