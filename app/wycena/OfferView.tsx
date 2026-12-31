"use client";
import {useEffect,useRef,useState} from "react";
import {Button} from "@/components/ui/button";
import {createClient} from "@/lib/supabase/client";
import {type Item,line,total,money} from "@/lib/work";
import {CheckCircle2,FileText} from "lucide-react";
type Offer={number:number;note:string;items:Item[];expires_at:string;created_at:string};
type Decision="accepted"|"declined";
export default function OfferView(){
 const [offer,show]=useState<Offer>();
 const [choice,choose]=useState<Decision>();
 const [done,finish]=useState<Decision>();
 const [busy,lock]=useState(false);
 const [message,notify]=useState("");
 const token=useRef("");
 useEffect(()=>{
  let live=true;
  async function read(){
   const secret=window.location.hash.slice(1);
   if(!/^[a-f0-9]{64}$/.test(secret)){notify("Link jest niepełny. Otwórz pełny adres z wiadomości.");return}
   token.current=secret;
   try{
    const {data,error}=await createClient().rpc("mpe_view_offer",{secret,decision:null});
    if(!live)return;
    if(error)throw error;
    if(!data){notify("Link wygasł, został unieważniony lub decyzja jest już zapisana. W razie pytań skontaktuj się z MPE.");return}
    total(data.items);
    show(data);
   }catch{if(live)notify("Nie udało się pobrać wyceny. Sprawdź połączenie i odśwież stronę.")}
  }
  void read();
  const reset=()=>location.reload();
  window.addEventListener("hashchange",reset);
  return ()=>{live=false;window.removeEventListener("hashchange",reset)};
 },[]);
 async function send(){
  if(!choice||busy)return;
  lock(true);
  try{
   const {data,error}=await createClient().rpc("mpe_view_offer",{secret:token.current,decision:choice});
   if(error||data?.state!==choice)throw Error();
   finish(choice);history.replaceState(history.state,"","/wycena");
  }catch{notify("Nie udało się potwierdzić zapisu. Sprawdź u wykonawcy, czy decyzja dotarła.")}finally{show(undefined);lock(false)}
 }
 return <main className="mx-auto min-h-dvh max-w-2xl space-y-6 px-4 py-8 pb-32">
 <div className="flex items-center gap-3 text-primary"><FileText/><strong>MPE · Instalacje elektryczne</strong></div>
 {done?<section role="status" className="space-y-4 rounded-2xl border bg-card p-6"><CheckCircle2 className="size-10 text-primary"/><h1 className="text-2xl font-bold">{done==="accepted"?"Wycena zaakceptowana":"Wycena odrzucona"}</h1><p>Dziękuję za odpowiedź. Decyzja została zapisana. Możesz zamknąć tę stronę.</p></section>:!offer?<p role="status">{message||"Pobieranie wyceny…"}</p>:<>
 <div><h1 className="text-3xl font-semibold">Wycena #{offer.number}</h1><p className="mt-2 text-sm text-muted-foreground">Link ważny do {new Date(offer.expires_at).toLocaleString("pl-PL",{timeZone:"Europe/Warsaw",dateStyle:"long",timeStyle:"short"})} czasu polskiego</p></div>
 <section className="divide-y rounded-2xl border bg-card px-4">{offer.items.map((row,i)=><div key={i} className="space-y-1 py-4"><h2 className="break-words font-medium">{row.name}</h2><div className="flex flex-wrap justify-between gap-2"><span className="text-sm text-muted-foreground">{row.qty/100} {row.unit} × {money(row.price)}</span><strong>{money(line(row))}</strong></div></div>)}
 <div className="flex flex-wrap items-center justify-between gap-2 py-5"><span>Razem brutto</span><strong className="text-2xl text-primary">{money(total(offer.items))}</strong></div></section>
 {offer.note&&<section><h2 className="mb-2 font-semibold">Uwagi do wyceny</h2><p className="whitespace-pre-wrap break-words text-muted-foreground">{offer.note}</p></section>}
 <section className="space-y-3 rounded-2xl border p-4">
 {!choice?<><h2 className="font-semibold">Twoja decyzja</h2><p className="text-sm text-muted-foreground">Po wyborze poproszę o potwierdzenie.</p>
 <Button className="h-12 w-full" onClick={()=>choose("accepted")}>Akceptuję wycenę</Button><Button className="h-12 w-full" variant="outline" onClick={()=>choose("declined")}>Odrzucam wycenę</Button></>:<>
 <h2 className="font-semibold" role="status">{choice==="accepted"?"Potwierdzasz przyjęcie":"Potwierdzasz odrzucenie"} wyceny na {money(total(offer.items))}?</h2>
 <p className="text-sm text-muted-foreground">Po potwierdzeniu link przestanie działać. Zmiana decyzji będzie wymagała kontaktu z wykonawcą.</p>
 <Button className="h-12 w-full" disabled={busy} onClick={send}>{busy?"Zapisywanie…":choice==="accepted"?"Potwierdzam akceptację":"Potwierdzam odrzucenie"}</Button>
 <Button className="h-12 w-full" variant="ghost" disabled={busy} onClick={()=>choose(undefined)}>Wróć</Button>
 </>}
 </section></>}
 </main>
}
