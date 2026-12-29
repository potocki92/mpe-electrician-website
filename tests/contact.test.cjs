const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");
function load(relative) {
  const filename = path.resolve(__dirname, "..", relative);
  const compiled = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true }
  }).outputText;
  const mod = new Module(filename, module);
  mod.filename = filename; mod.paths = module.paths;
  mod._compile(compiled, filename); return mod.exports;
}
const { getSubmissionId, clearSubmissionId } = load("lib/contact/submission-id.ts");
const { ContactFormSchema } = load("components/features/contact/contact_form/contact_schema.ts");
const { mapContactToLeadInsert } = load("modules/contact/contact.mapper.ts");
const a = "df6d413a-0557-49ca-8cb8-4ed0112970df";
const b = "513e1ede-6cb2-4c10-beb2-109616174a33";
const base = { name:"TEST MPE", email:"test@example.invalid", phone:"000000000", clientType:"private", services:[], message:"Test zlecenia", location:"Bolesławiec", timeline:"quote_only", privacyPolicy:true };
test("reopen/retry reuses one ID; confirmed success makes the next request new", () => {
  const data = new Map(), storage = { getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k) };
  assert.equal(getSubmissionId(storage,()=>a,100), a);
  assert.equal(getSubmissionId(storage,()=>b,200), a);
  clearSubmissionId(storage,b);
  assert.equal(getSubmissionId(storage,()=>b,300), a);
  clearSubmissionId(storage,a);
  assert.equal(getSubmissionId(storage,()=>b,400), b);
});
test("no storage still permits submission",()=>assert.equal(getSubmissionId(null,()=>a),a));
test("validate a described request, reject absent consent and empty/invalid contact",()=>{
  assert.equal(ContactFormSchema.safeParse(base).success,true);
  assert.equal(ContactFormSchema.safeParse({...base,privacyPolicy:false}).success,false);
  assert.equal(ContactFormSchema.safeParse({...base,message:""}).success,false);
  assert.equal(ContactFormSchema.safeParse({...base,phone:"---------"}).success,false);
  assert.equal(ContactFormSchema.safeParse({...base,services:["not-a-uuid"]}).success,false);
});
test("file limit and mime validation are enforced",()=>{
  assert.equal(ContactFormSchema.safeParse({...base,attachments:new File(["x"],"test.pdf",{type:"application/pdf"})}).success,true);
  assert.equal(ContactFormSchema.safeParse({...base,attachments:new File(["x"],"test.exe",{type:"application/octet-stream"})}).success,false);
  assert.equal(ContactFormSchema.safeParse({...base,attachments:new File([new Uint8Array(4*1024*1024+1)],"test.pdf",{type:"application/pdf"})}).success,false);
});
test("preserves actual timeline, location, readable service and idempotent id",()=>{
  const row=mapContactToLeadInsert({ formData:base, submissionId:a, sessionId:"test-session", serviceNames:["Montaż gniazdka"], attachmentUrl:null });
  assert.equal(row.id,a); assert.equal(row.timeline,"quote_only"); assert.equal(row.preferred_date,null); assert.equal(row.location,"Bolesławiec"); assert.deepEqual(row.service_type,["Montaż gniazdka"]);
});
