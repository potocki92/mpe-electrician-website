import type {Lead} from "@/types/domain";
export type Pair={first_id:string;second_id:string};
export type Match={lead:Lead;reason:string;dismissed:boolean};
export const pair=(a:string,b:string):Pair=>a<b?{first_id:a,second_id:b}:{first_id:b,second_id:a};
function keys(l:Lead){
  const phone=(l.phone||"").replace(/\D/g,"").replace(/^(?:0048|48)(?=\d{9}$)/,"");
  const email=(l.email||"").trim().toLowerCase();
  return [phone.length>=9?"tel:"+phone:"",email.includes("@")?"email:"+email:""].filter(Boolean);
}
function details(l:Lead){
  const message=(l.message||"").trim().toLowerCase().replace(/\s+/g," ");
  return message.length>=12?message:"";
}
export function findDuplicates(rows:Lead[],ignored:Pair[]){
  const excluded=new Set(ignored.map(x=>x.first_id+":"+x.second_id));
  const result=new Map<string,Match[]>();
  const groups=new Map<string,Lead[]>();
  for(const row of rows){
    if(row.deleted_at)continue;
    const matches=new Map<Lead,string[]>();
    for(const k of keys(row)){
      const previous=groups.get(k)??[];
      for(const other of previous){
        const diff=Math.abs(Date.parse(row.created_at)-Date.parse(other.created_at))/86400000;
        const same=!!details(row)&&details(row)===details(other);
        if(!(diff<=7||(diff<=90&&same)))continue;
        const reasons=matches.get(other)??[];
        reasons.push(k.startsWith("tel:")?"telefon":"e-mail");
        matches.set(other,reasons);
      }
      previous.push(row);
      groups.set(k,previous);
    }
    for(const [other,reasons] of matches){
      const ids=pair(row.id,other.id);
      if(details(row)&&details(row)===details(other))reasons.push("treść");
      const reason=reasons.join(" + ");
      const dismissed=excluded.has(ids.first_id+":"+ids.second_id);
      for(const [current,lead] of [[row,other],[other,row]]){
        const list=result.get(current.id)??[];
        list.push({lead,reason,dismissed});
        result.set(current.id,list);
      }
    }
  }
  return result;
}
