import type {Mark} from "@/lib/plan";

export function outlet(m:Mark) {
  return ["socket","double","power","feed"].includes(m.kind);
}

// Merge controls only in the simulation. Keep the original points for editing and pricing.
export function simulationMarks(marks:Mark[]) {
  const groups = new Map<string,Mark[]>();
  const targets = new Map(marks.filter(m=>m.path.length===1).map(m=>[m.id,m]));
  for (const m of targets.values()) {
    if (!m.channels?.length && !outlet(m) && m.kind!=="light") continue;
    const pos = m.path[0].x + ":" + m.path[0].y;
    if (!groups.has(pos)) groups.set(pos,[]);
    groups.get(pos)!.push(m);
  }
  const replacements = new Map<string,Mark>();
  const merged = new Set<string>();
  for (const points of groups.values()) {
    if (points.length===1 && !points[0].channels?.length) continue;
    points.sort((a,b)=>(b.channels?.length||0)-(a.channels?.length||0));
    const main=points[0];
    const unique = new Map<string,{name:string;ids:string[]}>();
    for(const m of points) {
      merged.add(m.id);
      const controls=m.channels?.length ? m.channels : [{name:[m.tag||m.circuit,m.note.split(" · ")[0]].filter(Boolean).join(" · ") || m.id,ids:[m.id]}];
      for(const ch of controls) {
        const ids=ch.ids.filter(id=>targets.has(id));
        if(!ids.length) continue;
        const key=JSON.stringify([...ids].sort());
        if (!unique.has(key)) unique.set(key,{name:[...new Set(ch.name.split(", "))].join(", "),ids});
      }
    }
    const local=(ids:string[])=>Number(ids.some(id=>targets.get(id)?.room===main.room));
    const channels=[...unique.values()].sort((a,b)=>local(b.ids)-local(a.ids));
    replacements.set(main.id,{...main,channels});
  }
  return marks.filter(m=>!merged.has(m.id)||replacements.has(m.id)).map(m=>replacements.get(m.id)||m);
}

export function isOn(m:Mark, flipped:string[], inactive:string[]) {
  return !inactive.includes(m.circuit) && (outlet(m) ? !flipped.includes(m.id) : flipped.includes(m.id));
}
export function changePoints(points:Mark[],flipped:string[],inactive:string[]) {
  const powered=points.filter(m=>!inactive.includes(m.circuit));
  if(!powered.length) return flipped;
  const on=!powered.every(m=>isOn(m,flipped,inactive));
  const result=new Set(flipped);
  for(const m of powered) {
    if(on!==outlet(m)) result.add(m.id);
    else result.delete(m.id);
  }
  return [...result];
}
