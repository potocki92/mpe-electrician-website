const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");

function compile(path, mocks = {}, navigator = {}) {
  const { outputText } = ts.transpileModule(fs.readFileSync(path, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
  });
  const api = {};
  new Function("exports", "require", "navigator", outputText)(api, name => mocks[name], navigator);
  return api;
}

const {findDuplicates, pair} = compile("lib/contact/duplicates.ts");
const lead = (id, day, extra = {}) => ({
  id, created_at: new Date(day * 86400000).toISOString(), name: "Jan", ...extra
});
const a = lead("a", 0, {phone: "+48 500-111-222", email: " ABC@example.org "});
const b = lead("b", 7, {phone: "500111222", email: "abc@example.org"});

test("one symmetric match for two shared contact details", () => {
  const result = findDuplicates([b,a], []);
  assert.deepEqual(result.get("a"), [{lead:b, reason:"telefon + e-mail", dismissed:false}]);
  assert.equal(result.get("b")[0].lead, a);
  assert.equal(findDuplicates([a, {...b, phone:"0048500111222", email:null}], []).get("a")[0].reason, "telefon");
});
test("extended window only for matching detailed messages", () => {
  const first = {...a, message:"Wymiana rozdzielnicy"};
  const next = day => lead("c", day, {phone:b.phone, message:"wymiana   ROZDZIELNICY "});
  assert.equal(findDuplicates([a,next(8)], []).size, 0);
  assert.equal(findDuplicates([first,next(90)], []).size, 2);
  assert.equal(findDuplicates([first,next(91)], []).size, 0);
});
test("ignore trashed, missing and unrelated contacts", () => {
  assert.equal(findDuplicates([a,{...b,deleted_at:"today"}, lead("c",2), lead("d",2,{phone:"501111222"})], []).size, 0);
});
test("marking a pair distinct is reversible and specific to the pair", () => {
  const rows = [a,b,{...b,id:"c"}];
  assert.deepEqual(findDuplicates(rows,[pair("b","a")]).get("a").map(m=>m.dismissed),[true,false]);
  assert.equal(findDuplicates(rows,[]).get("b")[0].dismissed,false);
});
test("cancelling the device prompt never exchanges an assertion", async () => {
  const calls = [];
  const client = {functions:{invoke:async (_, {body})=>{
    calls.push(body.action);
    return {data:{ref:"test", publicKey:{challenge:"AQI"}}};
  }}};
  const api = compile("lib/auth/passkeys.ts", {"@/lib/supabase/client":{createClient:()=>client}}, {
    credentials:{get:async ({publicKey})=>{
      assert.equal(publicKey.userVerification,"required");
      throw Error("cancelled");
    }}
  });
  await assert.rejects(api.loginWithKey(), /cancelled/);
  assert.deepEqual(calls, ["login"]);
});
