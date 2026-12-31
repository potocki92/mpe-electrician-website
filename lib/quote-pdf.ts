import type {Report} from "./time-report";
import {type Quote,line,money,total,warsaw,datePL} from "./work";

// Encode text as hex strings. Custom glyph names cover the Polish alphabet.
const extra="ĄĆĘŁŃÓŚŹŻąćęłńóśźż–•²³";
const names="Aogonek Cacute Eogonek Lslash Nacute Oacute Sacute Zacute Zdotaccent aogonek cacute eogonek lslash nacute oacute sacute zacute zdotaccent endash bullet twosuperior threesuperior";
function hex(value:string){
  return Array.from(value.normalize("NFC").replace(/[\s\u00a0]/g," "),c=>{
    const i=extra.indexOf(c), n=c.charCodeAt(0);
    return (i>=0?128+i:n>=32&&n<=126?n:63).toString(16).padStart(2,"0");
  }).join("");
}
function wrap(text:string,size:number,width:number){
  const out:string[]=[];
  let row="",w=0;
  for(const word of text.trim().split(/\s+/)){
    const weight=(s:string)=>Array.from(s).reduce((a,c)=>a+("MW@%".includes(c)?1:"il.,:; !".includes(c)?.32:/[A-ZĄĆĘŁŃÓŚŻŹ]/.test(c)?.8:.65),0)*size;
    if(row && w+weight(" "+word)>width){out.push(row);row="";w=0;}
    for(const c of (row?" ":"")+word){
      if(w+weight(c)>width){out.push(row);row="";w=0;}
      row+=c; w+=weight(c);
    }
  }
  if(row) out.push(row);
  return out;
}

export function buildPdf(q:Quote|Report,jpeg:string){
  const objects:string[]=["",""];
  const add=(value:string)=>objects.push(value);
  for(const name of ["Helvetica","Helvetica-Bold"])add("<< /Type /Font /Subtype /Type1 /BaseFont /"+name+" /Encoding << /Type /Encoding /BaseEncoding /WinAnsiEncoding /Differences [128 /"+names.split(" ").join(" /")+"] >> >>");
  add("<< /Type /XObject /Subtype /Image /Width 200 /Height 272 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+jpeg.length+" >>\nstream\n"+jpeg+"\nendstream");
  const pages:number[]=[];
  let ops="",y=0;
  const dark="0.07 0.08 0.10",gold="1 0.75 0.02",grey="0.32 0.35 0.40";
  const rect=(x:number,t:number,w:number,h:number,color:string)=>{ops+=color+" rg "+x+" "+(842-t-h)+" "+w+" "+h+" re f\n";};
  const text=(x:number,t:number,s:string,size=10,bold=false,color=dark)=>{
    ops+="BT "+color+" rg /"+(bold?"B":"R")+" "+size+" Tf "+x+" "+(842-t)+" Td <"+hex(s)+"> Tj ET\n";
  };
  function finish(){
    rect(36,787,523,1,"0.84 0.85 0.87");
    text(36,807,"MPE  /  Mateusz Potocki     •     NIP 6121889056     •     REGON 540677492",9,false,grey);
    text(508,807,"Str. "+(pages.length+1),9,true);
    const stream=add("<< /Length "+ops.length+" >>\nstream\n"+ops+"endstream");
    pages.push(add("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /R 3 0 R /B 4 0 R >> /XObject << /Logo 5 0 R >> >> /Contents "+stream+" 0 R >>"));
  }
  function page(first=false){
    ops="";
    rect(0,0,595,94,dark);
    rect(0,94,595,4,gold);
    ops+="q 44 0 0 60 34 765 cm /Logo Do Q\n";
    text(92,39,"MPE  /  INSTALACJE ELEKTRYCZNE",12,true,gold);
    text(92,57,"Mateusz Potocki",10,true,"1 1 1");
    text(92,72,"ul. Cicha 5/4, 59-700 Bolesławiec",9,false,"0.85 0.86 0.87");
    if("rows" in q){
      text(390,42,"RAPORT  /  "+q.currency,15,true,"1 1 1");
      text(390,65,q.period+"   •   MPE Admin",11,false,"1 1 1");
      y=122;
      return;
    }
    text(402,42,"WYCENA  #"+q.number,15,true,"1 1 1");
    text(402,64,datePL(warsaw(new Date(q.created_at))),10,false,"1 1 1");
    y=128;
    if(first){
      text(36,y,"DLA KLIENTA",9,true,grey); y+=23;
      for(const row of wrap(q.customer,16,515)){text(36,y,row,16,true);y+=20;}
      for(const row of wrap(q.location,11,515)){text(36,y,row,11,false,grey);y+=15;}
      y+=12;
    }
    rect(36,y,523,26,dark);
    ["Zakres prac","Ilość","J.m.","Cena brutto","Razem brutto"].forEach((s,i)=>text([45,273,330,375,465][i],y+17,s,9,true,"1 1 1"));
    y+=26;
  }
  page(true);
  if("rows" in q){
    q.rows.forEach(([label,value],idx)=>{
      const lines=wrap(label,10,285);
      const height=22+lines.length*14;
      if(y+height>770){finish();page();}
      if(idx===2)rect(36,y,523,height,gold);
      else if(idx%2===0)rect(36,y,523,height,"0.96 0.97 0.98");
      lines.forEach((s,i)=>text(46,y+21+i*14,s,10,idx<3));
      text(348,y+21,value,10,true);
      y+=height;
    });
    if(y>719){finish();page();}
    text(36,y+22,"Wynik = otrzymane wpłaty i zaliczki minus zapisane koszty, według dat operacji.",9,false,grey);
    text(36,y+38,"Czas w formacie godziny:minuty:sekundy. Pominięto anulowane wpisy i trwający pomiar.",9,false,grey);
  }else{
  q.items.forEach((item,index)=>{
    const rows=wrap(item.name,10,215);
    const height=22+rows.length*13;
    if(y+height>766){finish();page();}
    if(index%2===0) rect(36,y,523,height,"0.96 0.97 0.98");
    rows.forEach((s,i)=>text(45,y+20+i*13,s));
    text(273,y+20,String(item.qty/100).replace(".",","),9);
    text(330,y+20,item.unit,9);
    text(375,y+20,money(item.price),9);
    text(465,y+20,money(line(item)),9,true);
    y+=height;
  });
  const note=wrap(q.note,10,507);
  if(y+112+note.length*14>780){finish();page();}
  y+=15;rect(36,y,523,49,gold);
  text(49,y+30,"ŁĄCZNIE BRUTTO",12,true);
  text(317,y+31,money(total(q.items)),17,true);
  if(note.length){
    y+=76;text(36,y,"UWAGI",9,true,grey);
    note.forEach((s,i)=>text(36,y+19+i*14,s));
  }
  }
  finish();
  objects[0]="<< /Type /Catalog /Pages 2 0 R >>";
  objects[1]="<< /Type /Pages /Count "+pages.length+" /Kids ["+pages.map(n=>n+" 0 R").join(" ")+"] >>";
  let file="%PDF-1.4\n",index="0000000000 65535 f \n";
  objects.forEach((body,i)=>{
    index+=String(file.length).padStart(10,"0")+" 00000 n \n";
    file+=(i+1)+" 0 obj\n"+body+"\nendobj\n";
  });
  const offset=file.length;
  file+="xref\n0 "+(objects.length+1)+"\n"+index+"trailer\n<< /Size "+(objects.length+1)+" /Root 1 0 R >>\nstartxref\n"+offset+"\n%%EOF";
  return Uint8Array.from(file,c=>c.charCodeAt(0));
}
export async function downloadQuote(q:Quote|Report){
  const img=new Image();
  img.src="/images/brand.png";
  await img.decode();
  const canvas=document.createElement("canvas");
  canvas.width=200;canvas.height=272;
  const ctx=canvas.getContext("2d")!;
  ctx.fillStyle="#121419";ctx.fillRect(0,0,200,272);ctx.drawImage(img,0,0,200,272);
  const bytes=buildPdf(q,atob(canvas.toDataURL("image/jpeg",.96).split(",")[1]));
  const url=URL.createObjectURL(new Blob([bytes],{type:"application/pdf"}));
  const link=document.createElement("a");
  link.href=url;link.download="rows" in q?"MPE-raport-"+q.period+"-"+q.currency+".pdf":"MPE-wycena-"+q.number+".pdf";
  document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}
