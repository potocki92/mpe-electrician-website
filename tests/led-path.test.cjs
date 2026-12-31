const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
const api = {};
const code = ts.transpileModule(fs.readFileSync("lib/led-path.ts","utf8"), {
  compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}
}).outputText;
new Function("exports",code)(api);
const {strip,litDistance,pointAt} = api;

for (const [width,viewport] of [[320,568],[390,844],[786,1400],[1024,768],[1440,900],[1920,1080]]) {
 test("LED route stays in the gutters and reaches the contact badge at "+width+"px",()=>{
  for (const height of [2000,5200]) {
   const t=strip(width,height);
   assert.equal(t.points[0].x,0);
   assert.equal(t.points.at(-1).x,0);
   assert.equal(t.points.at(-1).y,height);
   assert.ok(t.edge<width/2 && t.edge>=Math.min(width/2-16,640));
   let last=0;
   for(let top=viewport;top>=-height;top-=13){
    const lit=litDistance(t,top,viewport);
    assert.ok(lit>=last&&lit<=t.length);
    const p=pointAt(t.points,lit);
    if(p.y>60&&p.y<height-60){
     assert.equal(p.x,t.edge);
     assert.ok(Math.abs(p.y+top-viewport*.58)<.001);
    }
    last=lit;
   }
   assert.equal(last,t.length);
   assert.equal(litDistance(t,viewport,viewport),0);
  }
 });
}

