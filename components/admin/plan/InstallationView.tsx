import type { Floor, Kind, Mark, Cabinet } from "@/lib/plan";

type Channel = {name:string; ids:string[]};
type Item = {id:string;map:string;layer:string;q:number;kind:string;name?:string;note?:string;room?:string;
  x:number;y:number;coords?:number[][];symbol?:string;label?:string;height?:string;rotation?:number;qty?:number};
type Layout = {rows:{id:string;name:string;capacity:number}[];modules:{id:string;type:string;name:string;q?:number;order:number;width:number;row:string}[]};
type Geometry = {backgrounds:Record<string,string>;assignments:Record<string,string>;rooms:Record<string,string>;
  links:Record<string,Channel[]>;din:Layout};
export type Model = {points:Item[];routes:Item[];layers:{id:string;name:string;map:string}[];circuits:{n:number;name:string;protection:string}[];dinLayout?:Layout;mpeFloors?:Floor[]};
const maps:Record<string,[string,number,number,number,number]> = {
 floor:["Parter",145,380,2050,1550],attic:["Poddasze",108,510,2060,1460],site:["Działka",0,0,1131,1600]
};
const q=(n?:number)=>n?"Q"+String(n).padStart(2,"0"):"";
const kinds:Record<string,Kind>={socket:"socket",switch:"switch",light:"light",sensor:"sensor",panel:"board",reserve:"reserve",riser:"riser",power:"feed",control:"switch",trunk:"feed",
 air_manifold:"air",air_unit:"air",air_external:"air",supply_air:"air",extract_air:"air",intake:"air",exhaust:"air",stair:"riser",equipment:"equipment",drain:"drain",water:"water",heat:"heat",manifold:"heat",heating_loop:"heat",flow:"heat",return_heat:"heat",ufh_supply:"heat",ufh_return:"heat",cold_water:"water",hot_water:"water",condensate:"drain"};
const codes:Record<string,Kind>={socket_double:"double",feed_3:"power",feed_1:"feed",feed_unknown:"feed",push:"push",knx:"knx",knx_hub:"knx",shutter:"blinds",shutter_bus:"knx",shutter_push:"blinds",motor:"blinds",camera:"alarm",lan:"lan",lan_double:"lan",alarm:"alarm",box:"box",pir:"sensor",thermostat:"sensor",panel:"board",it:"lan",ap:"lan",contact:"alarm"};
function cabinet(layout:Layout):Cabinet {
 const cols=Math.max(...layout.rows.map(r=>r.capacity));
 const devices=layout.rows.flatMap((r,row)=>{
   let start=0;
   return layout.modules.filter(m=>m.row===r.id).sort((a,b)=>a.order-b.order).map(m=>{
     const device={id:m.id,type:m.type,name:m.name,circuit:q(m.q),width:m.width,row,start};
     start+=m.width;
     if(start>cols)throw Error("Przekroczona pojemność szyny");
     return device;
   });
 });
 return {cols,rows:layout.rows.length,devices};
}
const excluded = new Set([
  "mep-d-floor", "mep-u-floor", "mep-w-floor", "mep-h-floor", "mep-v-floor",
  "attic-water", "attic-heat", "attic-vent", "attic-coord",
]);
function electrical(f: Floor): Floor {
  const layers = f.layers && Object.fromEntries(
    Object.entries(f.layers).filter(([id]) => !excluded.has(id)),
  );
  return {
    ...f, layers,
    marks: f.marks.filter(m => !excluded.has(m.layer || "") ||
      (!!m.circuit && !["drain", "heat", "water", "air"].includes(m.kind)))
      .map(m => excluded.has(m.layer || "") ? {...m, layer:undefined} : m),
  };
}
export function nativeFloors(model:Model,g:Geometry):Floor[]{
 if(model.mpeFloors)return model.mpeFloors.map(electrical);
 const labels=Object.fromEntries(model.circuits.map(c=>[q(c.n),c.name]));
 return Object.entries(maps).map(([id,[name,left,top,w,h]],i)=>{
   const at=([x,y]:number[])=>({x:((id==="site"?x:108+1.493*x)-left)/w,y:((id==="site"?y:200+1.491*y)-top)/h});
   const items=[...model.points,...model.routes].filter(p=>p.map===id);
   const marks:Mark[]=items.map(p=>{
     const room=p.room||g.assignments[p.id]||"";
     const kind=codes[p.symbol||""]||kinds[p.kind]||"equipment";
     return {id:p.id,kind,layer:p.layer,tag:p.label,rotation:p.rotation,channels:g.links[p.id],
       room:(room.startsWith("1/")?room+" ":"")+(g.rooms[room]||room),
       circuit:q(p.q),wire:"",height:String(p.height||""),units:p.qty||1,
       note:[p.name,p.note].filter(Boolean).join(" · "),path:(p.coords||[[p.x,p.y]]).map(at)};
   });
   return electrical({id,name,marks,ratio:w/h, drawing:{svg:g.backgrounds[id],left:0,top:0,width:1,height:1,labels},
    layers:Object.fromEntries(model.layers.filter(l=>l.map===id).map(l=>[l.id,l.name])),
    ...(i===0?{cabinet:cabinet(model.dinLayout||g.din)}:{})});
 });
}
