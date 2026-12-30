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
test("calendar starts on Monday, spans a leap day and uses Polish dates",()=>{
  const days=work.monthGrid("2028-02");
  assert.equal(days[0],"2028-01-31");
  assert.ok(days.includes("2028-02-29"));
  assert.equal(work.warsaw(new Date("2026-12-31T23:05:00Z")),"2027-01-01");
});
test("multiday job excludes ending midnight and cancelled jobs",()=>{
  const job={starts:"2027-01-30T12:00:00",ends:"2027-02-01T00:00:00",state:"planned"};
  for(const d of ["2027-01-30","2027-01-31"]) assert.ok(work.onDay(job,d));
  assert.equal(work.onDay(job,"2027-02-01"),false);
  assert.equal(work.onDay({...job,state:"cancelled"},"2027-01-30"),false);
});
test("contact links require matching phone or email, never empty values",()=>{
  assert.equal(work.related({},{}),false);
  assert.ok(work.related({email:"User@example.com"},{email:" user@example.com "}));
  assert.ok(work.related({phone:"+48 501-123-456"},{phone:"501123456"}));
  assert.equal(work.related({phone:"123"},{phone:"123"}),false);
});
test("gross amounts round per line in grosze, decimal comma accepted",()=>{
  assert.equal(work.decimal("5,09"),509);
  assert.ok(Number.isNaN(work.decimal("0.001")));
  assert.throws(()=>work.line({qty:100,price:-1}));
  assert.equal(work.total([{qty:150,price:101},{qty:300,price:200}]),752);
});
test("multi-page PDF has valid xref offsets and text cannot inject PDF commands",()=>{
  const items=Array.from({length:60},()=>({name:"Gniazdo (test) /OpenAction",unit:"szt.",qty:100,price:1000}));
  const pdf=Buffer.from(buildPdf({created_at:"2026-12-01T12:00:00Z",number:3,customer:"Łukasz",location:"Bolesławiec",items,note:""}, "mock")).toString("latin1");
  assert.ok(pdf.startsWith("%PDF-1.4"));
  assert.ok(!pdf.includes("/OpenAction"));
  assert.ok(pdf.match(/\/Type \/Page /g).length>1);
  const offset=Number(pdf.match(/startxref\n(\d+)/)[1]);
  assert.equal(pdf.slice(offset,offset+4),"xref");
  const entries=[...pdf.matchAll(/(\d{10}) 00000 n /g)];
  entries.forEach((m,i)=>assert.ok(pdf.slice(+m[1]).startsWith((i+1)+" 0 obj")));
});
