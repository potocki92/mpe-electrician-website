"use client";
import {useState,useEffect,useRef} from "react";
import {Camera,Trash2} from "lucide-react";
import {Button} from "@/components/ui/button";
import {createClient} from "@/lib/supabase/client";
import {compress} from "@/lib/portfolio";
import {input} from "./WorkForms";

const stages={before:"Przed",during:"W trakcie",after:"Po"};
type Stage=keyof typeof stages;
type Photo={id:string;stage:Stage;caption:string;created_at:string};
function encode(blob:Blob){
 return new Promise<string>((resolve,reject)=>{
  const reader=new FileReader();
  reader.onload=()=>resolve(String(reader.result).split(",")[1]);
  reader.onerror=()=>reject(Error("Błąd odczytu zdjęcia."));
  reader.readAsDataURL(blob);
 });
}
function Preview({photo,remove}:{photo:Photo;remove:()=>void}){
 const ref=useRef<HTMLDivElement>(null);
 const [src,set]=useState("");
 const [retry,again]=useState(0);
 const [large,zoom]=useState(false);
 useEffect(()=>{
  let live=true;
  const observer=new IntersectionObserver(([entry])=>{
   if(!entry.isIntersecting)return;
   observer.disconnect();
   void createClient().from("mpe_site_photos").select("jpeg").eq("id",photo.id).single().then(({data})=>{
    if(live)set(data?"data:image/jpeg;base64,"+data.jpeg:"error");
   });
  });
  observer.observe(ref.current!);
  return ()=>{live=false;observer.disconnect()};
 },[photo.id,retry]);
 return <div ref={ref} className={"min-w-0 space-y-1 "+(large?"col-span-2":"")}>
 {src==="error"?<Button variant="outline" onClick={()=>{set("");again(i=>i+1)}}>Ponów</Button>:<button className="block w-full overflow-hidden rounded-xl bg-muted" aria-expanded={large} onClick={()=>zoom(!large)} aria-label={large?"Zmniejsz zdjęcie":"Powiększ zdjęcie"}>
 {src?<img alt={photo.caption||stages[photo.stage]} src={src} className={large?"w-full":"aspect-square w-full object-cover"}/>:<span className="block aspect-square animate-pulse"/>}</button>}
 <p className="break-words">{photo.caption}</p>
 <div className="flex flex-wrap items-center justify-between text-xs text-muted-foreground"><time>{new Date(photo.created_at).toLocaleDateString("pl-PL")}</time><Button aria-label="Usuń zdjęcie" variant="ghost" onClick={remove}><Trash2/></Button></div></div>
}
export function SiteAlbum({lead,lock}:{lead:string;lock:(b:boolean)=>void}){
 const [stage,set]=useState<Stage>("before");
 const [rows,list]=useState<Photo[]>([]);
 const [caption,describe]=useState("");
 const [message,notify]=useState("");
 const [rev,refresh]=useState(0);
 const [expanded,show]=useState(false);
 const file=useRef<HTMLInputElement>(null);
 useEffect(()=>{
  let live=true;
  async function read(){
   const all:Photo[]=[];
   for(let i=0;;i+=100){
    const {data,error}=await createClient().from("mpe_site_photos").select("id,stage,caption,created_at").eq("lead_id",lead).order("created_at",{ascending:false}).order("id").range(i,i+99);
    if(!live)return;
    if(error){notify("Nie udało się odczytać albumu.");return}
    all.push(...data);if(data.length<100)break;
   }
   list(all);
  }
  void read();return ()=>{live=false};
 },[lead,rev]);
 async function upload(files:File[]){
  if(!files.length)return;
  if(files.length>10)return notify("Wybierz do 10 zdjęć na raz.");
  lock(true);let n=0;
  try{
   for(const f of files){
    notify("Zapisywanie "+(n+1)+" z "+files.length+"…");
    const jpeg=await encode(await compress(f));
    const {error}=await createClient().from("mpe_site_photos").insert({lead_id:lead,stage,caption:caption.trim(),jpeg});
    if(error)throw Error("Sprawdź połączenie i wolne miejsce.");
    n++;
   }
   notify("Zapisane zdjęcia · "+n);describe("");
  }catch(e){notify("Potwierdzone zdjęcia · "+n+". "+(e instanceof Error?e.message:"Błąd zapisu.")+" Sprawdź album przed ponowieniem.")}
  finally{lock(false);refresh(v=>v+1)}
 }
 async function remove(p:Photo){
  if(!confirm("Usunąć zdjęcie na stałe?"))return;
  lock(true);
  try{const {error}=await createClient().from("mpe_site_photos").delete().eq("id",p.id).select("id").single();notify(error?"Nie potwierdzono usunięcia.":"Usunięto zdjęcie.")}
  finally{lock(false);refresh(v=>v+1)}
 }
 const visible=rows.filter(r=>r.stage===stage);
 return <details onToggle={e=>show(e.currentTarget.open)} className="space-y-3 rounded-xl border bg-card p-3">
 <summary className="cursor-pointer font-semibold">Dokumentacja zdjęciowa · {rows.length}</summary>
 <p className="text-xs text-muted-foreground">Prywatny album zgłoszenia. Zdjęcia nie trafią do portfolio ani wyceny.</p>
 <div className="grid grid-cols-3 gap-1">{(Object.keys(stages) as Stage[]).map(k=><Button key={k} className="px-1 text-xs" variant={k===stage?"default":"outline"} onClick={()=>{set(k);notify("")}}>{stages[k]} ({rows.filter(r=>r.stage===k).length})}</Button>)}</div>
 <input className={input} placeholder="Opis dodawanych zdjęć (opcjonalnie)" aria-label="Opis zdjęć" maxLength={180} value={caption} onChange={e=>describe(e.target.value)}/>
 <input type="file" accept="image/*" multiple hidden ref={file} onChange={e=>{const files=Array.from(e.target.files||[]);e.target.value="";void upload(files)}}/>
 <Button className="h-11 w-full" onClick={()=>file.current?.click()}><Camera/>Dodaj zdjęcia · {stages[stage]}</Button>
 {message&&<p role="status">{message}</p>}
 {expanded&&<div className="grid grid-cols-2 gap-3">{visible.map(p=><Preview key={p.id} photo={p} remove={()=>remove(p)}/>)}</div>}
 </details>
}
