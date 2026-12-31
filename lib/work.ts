export type Job={id:string;lead_id:string;title:string;address:string;starts:string;ends:string;state:"planned"|"done"|"cancelled"};
export type Item={name:string;unit:string;qty:number;price:number};
export type Quote={accepted_at?:string|null;item_costs?:(number|null)[]|null;id:string;lead_id:string;created_at:string;customer:string;location:string;items:Item[];note:string;number:number};
export function decimal(s:string){
  const v=s.trim().replace(",",".");
  return /^\d{1,7}(\.\d{1,2})?$/.test(v)?Math.round(Number(v)*100):NaN;
}
export function line(i:Item){
  if(!Number.isSafeInteger(i.qty)||!Number.isSafeInteger(i.price)||i.qty<=0||i.price<0||i.qty>10000000||i.price>100000000) throw Error("Sprawdź ilość i cenę pozycji.");
  return Math.floor((i.qty*i.price+50)/100);
}
export function total(items:Item[]){return items.reduce((sum,i)=>sum+line(i),0);}
export const money=(n:number)=>(n/100).toLocaleString("pl-PL",{minimumFractionDigits:2,maximumFractionDigits:2})+" zł";
export const datePL=(s:string)=>s.slice(0,10).split("-").reverse().join(".");
export const warsaw=(d=new Date())=>d.toLocaleDateString("sv-SE",{timeZone:"Europe/Warsaw"});
export const period=(j:Pick<Job,"starts"|"ends">)=>datePL(j.starts)+" "+j.starts.slice(11,16)+" – "+(j.ends.slice(0,10)===j.starts.slice(0,10)?"":datePL(j.ends)+" ")+j.ends.slice(11,16);
export const onDay=(j:Pick<Job,"starts"|"ends">&{state:string},day:string)=>j.state!=="cancelled" && j.starts.slice(0,10)<=day && j.ends.slice(0,16)>day+"T00:00";
export function monthGrid(month:string){
  const d=new Date(month+"-01T12:00:00Z");
  d.setUTCDate(1-(d.getUTCDay()+6)%7);
  return Array.from({length:42},(_,i)=>new Date(d.getTime()+i*86400000).toISOString().slice(0,10));
}
export function related(a:{phone:string;email:string},b:{phone:string;email:string}){
  const phone=(s:string)=>(s||"").replace(/\D/g,"").replace(/^(0048|48)(?=\d{9}$)/,"");
  const email=(s:string)=>(s||"").trim().toLowerCase();
  return (phone(a.phone).length>=9 && phone(a.phone)===phone(b.phone)) ||
    (email(a.email).includes("@") && email(a.email)===email(b.email));
}

