const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const ts=require("typescript");
function load(path,work){
  const filename=require.resolve(path);
  const out=ts.transpileModule(fs.readFileSync(filename,"utf8"),{
    compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}
  }).outputText;
  const exports={};
  new Function("exports","require",out)(exports,()=>work);
  return exports;
}
const work=load("../lib/work.ts");
const {buildPdf}=load("../lib/quote-pdf.ts",work);
const {selling,calculate}=load("../lib/installation.ts",work);
const wire={id:"a",category:"Przewody",unit:"m",purchase:8000,margin:2000,rate:0,name:"Przewód"};
const job={id:"b",category:"Robocizna",unit:"pkt",purchase:0,margin:0,rate:12000,name:"Punkt"};
test("margin is a share of selling price with cent rounding",()=>{
 assert.equal(selling(wire),10000);
 assert.equal(selling({...wire,purchase:101,margin:0}),101);
 assert.equal(selling({...wire,purchase:101,margin:2000}),126);
 assert.ok(Number.isNaN(selling({...wire,margin:10000})));
});
test("mixes points, area, equipment and fractional cable lengths",()=>{
 const r=calculate([{product:wire,quantity:"2,50"},{product:job,quantity:"3"},{product:{...job,unit:"m²"},quantity:"1.25"},{product:{...wire,unit:"szt."},quantity:"2"}]);
 assert.equal(r.labor,51000);
 assert.equal(r.materials,45000);
 assert.equal(r.gross,96000);
 assert.equal(r.spread,9000);
 assert.deepEqual(r.item_costs,[20000,null,null,16000]);
});
test("rejects fractional points, 61 lines and empty or negative quantities",()=>{
 for(const quantity of ["0","-1","1.5","","2.001"])assert.throws(()=>calculate([{product:job,quantity}]));
 assert.throws(()=>calculate(Array(61).fill({product:job,quantity:"1"})));
});
test("private costs do not change a single byte of the customer PDF",()=>{
 const r=calculate([{product:wire,quantity:"2,50"}]);
 assert.deepEqual(Object.keys(r.items[0]).sort(),["name","price","qty","unit"]);
 const q={created_at:"2026-12-01T12:00:00Z",number:3,customer:"Test",location:"Bolesławiec",items:r.items,note:""};
 assert.deepEqual(buildPdf({...q,item_costs:r.item_costs},"mock"),buildPdf(q,"mock"));
});
