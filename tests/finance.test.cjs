const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
const api = {};
new Function("exports", ts.transpileModule(fs.readFileSync("lib/finance.ts","utf8"),{
 compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}
}).outputText)(api);
const {cents,summary,status,shift}=api;
test("amounts are exact cents, malformed and negative amounts rejected",()=>{
 assert.equal(cents("1 245,01"),124501);
 assert.equal(cents("0.29"),29);
 assert.equal(cents("5,1"),510);
 for(const invalid of ["","-2","1.234","3e2","1,2.4"])assert.equal(cents(invalid),0);
});
test("cash flow excludes voids and separates currencies, years and months",()=>{
 const base={currency:"PLN",booked:"2026-12-30",amount:10001,category:"advance"};
 const entries=[base,{...base,category:"payment",amount:999},{...base,category:"fuel",amount:500},
 {...base,voided:true},{...base,currency:"EUR"},{...base,booked:"2026-01-03"},{...base,booked:"2027-01-02"}];
 assert.equal(summary(entries,"PLN","2026-12").profit,10500);
 assert.equal(summary(entries,"PLN","2026").received,21001);
 assert.equal(summary(entries,"EUR","2026").received,10001);
 assert.equal(summary(entries,"PLN","2026").sums.fuel,500);
});
test("payment state prioritizes full settlement and allows payment on due date",()=>{
 const o={paid:20,total:100,deadline:"2026-12-31"};
 assert.equal(status(o,"2026-12-31"),"Częściowo");
 assert.equal(status(o,"2027-01-01"),"Po terminie");
 assert.equal(status({...o,paid:100},"2027-01-01"),"Opłacone");
 assert.equal(status({...o,paid:0},"2026-12-31"),"Do zapłaty");
});
test("comparison crosses December and January",()=>{
 assert.equal(shift("2027-01",-1),"2026-12");
 assert.equal(shift("2026-12",1),"2027-01");
 assert.equal(shift("2027",-1),"2026");
});
