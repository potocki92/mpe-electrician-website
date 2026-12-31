"use client";
import {useState} from "react";
import {Button} from "@/components/ui/button";
import {createClient} from "@/lib/supabase/client";
import {input} from "./WorkForms";
export type Offer={quote_id:string;state:"pending"|"declined"|"accepted"|"revoked";expires_at:string;closed_at:string|null};
const labels={pending:"Oczekuje na decyzję",declined:"Odrzucono online",accepted:"Zaakceptowano online",revoked:"Link unieważniony"};
export function OnlineOffer({id,eligible,offer,lock,reload}:{id:string;eligible:boolean;offer?:Offer;lock:(b:boolean)=>void;reload:()=>void}){
 const [link,set]=useState("");
 const [msg,notify]=useState("");
 const expired=offer&&offer.state==="pending"&&Date.parse(offer.expires_at)<=Date.now();
 const active=offer?.state==="pending"&&!expired;
 async function change(revoke:boolean){
  if(active&&!confirm(revoke?"Unieważnić link do tej wyceny?":"Nowy link unieważni poprzedni. Kontynuować?"))return;
  lock(true);notify("");set("");
  try{
   const {data,error}=await createClient().rpc("mpe_issue_offer",{qid:id,revoke_only:revoke});
   if(error||(!revoke&&!data))throw Error();
   if(!revoke)set(window.location.origin+"/wycena#"+data);
  }catch{notify("Nie potwierdzono operacji. Sprawdź najnowszą wersję i stan wyceny.")}
  finally{lock(false);reload()}
 }
 if(!offer&&!eligible)return null;
 return <div className="space-y-2 rounded-xl border p-3">
 <div className="flex flex-wrap items-center justify-between"><strong>Decyzja online</strong><Button variant="ghost" onClick={reload}>Odśwież</Button></div>
 {offer&&<p className="text-sm text-primary">{expired?"Link wygasł":labels[offer.state]} · {active?"do ":""}{new Date(offer.closed_at||offer.expires_at).toLocaleString("pl-PL",{timeZone:"Europe/Warsaw"})}</p>}
 {eligible&&<><p className="text-xs text-muted-foreground">Każdy z linkiem może raz odpowiedzieć. Link wygasa po 7 dniach lub po zapisaniu nowej wersji. Wyślij go wyłącznie klientowi.</p>
 <div className="flex flex-wrap gap-2"><Button variant="outline" onClick={()=>change(false)}>{active?"Wygeneruj nowy link":"Utwórz link"}</Button>{active&&<Button variant="ghost" onClick={()=>change(true)}>Unieważnij</Button>}</div></>}
 {link&&active&&<><input aria-label="Prywatny link" className={input} readOnly value={link} onFocus={e=>e.target.select()}/>
 <Button onClick={async()=>{try{await navigator.clipboard.writeText(link);notify("Skopiowano link.")}catch{notify("Zaznacz i skopiuj adres ręcznie.")}}}>Kopiuj link</Button>
 <p className="text-xs text-muted-foreground">Skopiuj teraz. Po zamknięciu historii będzie można wygenerować nowy link.</p></>}
 {msg&&<p role="status">{msg}</p>}
 </div>
}
