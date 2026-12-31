const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const ts=require("typescript");
function load(path,dep,fetch){
 const api={};
 const js=ts.transpileModule(fs.readFileSync("lib/"+path+".ts","utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
 new Function("exports","require","fetch",js)(api,()=>dep,fetch);
 return api;
}
const {timeIn,report,rate}=load("time-report",load("finance"));
const {buildPdf}=load("quote-pdf",load("work"));
const s={order_id:"a",started:"2026-12-31T22:00:00Z",stopped:"2027-01-01T01:00:00Z"};
test("Warsaw time is split at local midnight and excludes running sessions",()=>{
 assert.equal(timeIn(s,"2026-12"),3600000);
 assert.equal(timeIn(s,"2027"),7200000);
 assert.equal(timeIn({...s,stopped:null},"2026"),0);
 assert.equal(timeIn({started:"2026-06-30T21:00:00Z",stopped:"2026-06-30T23:00:00Z"},"2026-07"),3600000);
 assert.equal(rate(12000,7200000),6000);
 assert.equal(rate(100,0),null);
});
test("monthly report separates currencies and excludes voided payments",()=>{
 const a={id:"a",title:"Instalacja",currency:"PLN"};
 const e={currency:"PLN",amount:10000,category:"advance",order_id:"a",booked:"2026-12-31"};
 const r=report([a,{...a,id:"b",currency:"EUR"}],[e,{...e,category:"tools",amount:1200},{...e,voided:true},{...e,currency:"EUR"}],[s,{...s,order_id:"b"}],"2026-12","PLN");
 assert.equal(r.rows[2][1],"88,00 PLN");
 assert.equal(r.rows.at(-1)[1],"01:00:00   /   88,00 PLN");
 const pdf=Buffer.from(buildPdf({...r,rows:Array(8).fill(r.rows).flat()},"mock")).toString("latin1");
 assert.ok(pdf.match(/\/Type \/Page /g).length>1);
 assert.equal(pdf.slice(Number(pdf.match(/startxref\n(\d+)/)[1])).slice(0,4),"xref");
});
test("Google property selection and Pacific time range",()=>{
 const {matches,dates}=load("search-console");
 assert.ok(matches("sc-domain:example.pl","https://www.example.pl"));
 assert.ok(!matches("sc-domain:example.pl","https://badexample.pl"));
 assert.ok(matches("https://mpe.pl/","https://mpe.pl"));
 assert.deepEqual(dates(7,new Date("2027-01-02T03:00:00Z")),{startDate:"2026-12-25",endDate:"2026-12-31"});
});
test("Google requests use the matching property and omit private paths",async()=>{
 const calls=[];
 const api=load("search-console",null,async (url,options)=>{
 calls.push([url,options.body]);
 return {ok:true,json:async()=>url.endsWith("/sites")?{siteEntry:[{siteUrl:"https://mpe.pl/",permissionLevel:"siteOwner"}]}:{rows:[]}};
 });
 await api.searchReport("example","https://mpe.pl",30);
 assert.equal(calls.length,3);
 assert.match(calls[1][0],/https%3A%2F%2Fmpe.pl%2F/);
 assert.deepEqual(JSON.parse(calls[2][1]).dimensions,["query"]);
 assert.doesNotMatch(JSON.stringify(calls),/admin|example/);
});
