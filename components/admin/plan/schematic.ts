import type {Kind,Mark} from "@/lib/plan";

const line = (d: string) => '<path d="'+d+'"/>';
const circle = (r:number,x=0,y=0) => '<circle fill="white" r="'+r+'" cx="'+x+'" cy="'+y+'"/>';
const text = (value:string) => '<text fill="currentColor" stroke="none" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" font-weight="bold" y="3.5">'+value+'</text>';
const box = '<rect x="-13" y="-9" width="26" height="18" rx="2" fill="white"/>';
const contact = circle(3.8);
const shapes: Record<Kind,string> = {
  sensor:circle(4,-4)+line("M2 -5Q9 0 2 5M6 -9Q17 0 6 9"),riser:box+text("↑"),reserve:box+text("R"),equipment:box+text("U"),
  air:circle(11)+text("W"),water:circle(11)+text("H"),drain:circle(11)+text("K"),heat:circle(11)+text("CO"),
  socket:line('M-9 -6Q-9 4 0 4T9 -6M0 4V14'),
  double:line('M-9 -6Q-9 4 0 4T9 -6M-9 0Q-9 10 0 10T9 0M0 10V15'),
  switch:circle(3.8,0,3)+line('M2 -1L8 -11L12 -8'),
  stairs:contact+line('M2 -3L8 -11L12 -8M-2 3L-8 11L-12 8'),
  cross:contact+line('M2 -3L8 -11L12 -8M-2 3L-8 11L-12 8M-2 -3L-8 -11L-12 -8M2 3L8 11L12 8'),
  light:circle(9)+line('M-6 -6L6 6M6 -6L-6 6'),
  feed:circle(2.6,-7)+line('M-4 0H11'),
  power:circle(2.6,-7)+line('M-4 0H11M1 -4L-3 4M5 -4L1 4M9 -4L5 4'),
  push:circle(3.8,0,3)+line('M2 -1L8 -11M4 -11H12'),
  bell:line('M-10 6Q-7 4 -7 -2A7 7 0 0 1 7 -2Q7 4 10 6ZM-3 9Q0 13 3 9'),
  lan:box+text("LAN"),knx:box+text("KNX"),alarm:box+text("AL"),
  blinds:circle(10)+text("M")+line("M-14 0H-10M10 0H14"),
  board:box+text("TR"),box:box+contact,
};
export function diagramIcon(m: Mark) {
  const shape=shapes[m.kind]+(m.kind==="light" && /\bPIR\b/i.test(m.note)?line("M10 -5Q17 0 10 5"):"");
  const color=m.kind==="light"?"#9a5700":m.kind==="board"?"#185738":
    ["switch","stairs","cross","push"].includes(m.kind)?"#203d50":"#165b92";
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="-18 -18 36 36" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="white" stroke-width="6" color="white">'+shape+'</g><g stroke="'+color+'" color="'+color+'" stroke-width="2.45">'+shape+'</g></svg>';
  return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
}
