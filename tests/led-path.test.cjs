const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
const api = {};
const code = ts.transpileModule(fs.readFileSync("lib/led-path.ts","utf8"), {
  compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}
}).outputText;
new Function("exports",code)(api);
const {outline,pointAt,arrange,progress}=api;
for(const width of [320,390,786,1024,1440,1920]){
 test("LED splits and rejoins at centre on "+width+"px screens",()=>{
 const blocks=[{top:0,bottom:244,half:width/2-32,radius:16},
 {top:320,bottom:354,half:62,radius:50},
 {top:375,bottom:650,half:width/2-24,radius:16},
 {top:690,bottom:920,half:width/2-16,radius:16}];
 for(const b of blocks){
 const points=outline(b),length=points.at(-1).at;
 assert.equal(points[0].x,0);
 assert.equal(points.at(-1).x,0);
 assert.equal(points.at(-1).y,b.bottom);
 assert.equal(points[0].y,b.top);
 assert.equal(pointAt(points,length*.5).x,b.half);
 for(let i=0;i<100;i++){
 const p=pointAt(points,length*i/100);
 assert.ok(p.x>=0&&p.x<=b.half);
 if(p.y>b.top+b.radius&&p.y<b.bottom-b.radius)assert.equal(p.x,b.half);
 }
 }
 for(let y=-10;y<960;y++){
 const active=blocks.filter(b=>progress(b,y)>0&&progress(b,y)<1);
 assert.ok(active.length<=1);
 }
 });
}
test("mobile cards have independent paths, horizontal rows share one perimeter",()=>{
 const card={top:100,bottom:320,half:165,radius:16};
 const rows=arrange([card,{...card,top:101,bottom:323},{...card,top:345,bottom:580}]);
 assert.equal(rows.length,2);
 assert.equal(rows[0].bottom,323);
 assert.equal(rows[1].top,345);
 assert.equal(progress(rows[1],340),0);
 assert.equal(progress(rows[0],340),1);
});

