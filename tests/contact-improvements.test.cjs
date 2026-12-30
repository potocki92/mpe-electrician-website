const test = require("node:test");
const assert = require("node:assert/strict");
const ts = require("typescript");
const fs = require("node:fs");

function load(path) {
  const source = fs.readFileSync(require.resolve(path), "utf8");
  const exports = {};
  require("node:vm").runInNewContext(ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
  }).outputText, { exports });
  return exports;
}

const { createLeadSearch } = load("../lib/contact/lead-search.ts");
const { getWhatsAppLink, normalizeWhatsAppNumber } = load("../lib/whatsapp/whatsapp.ts");

test("search handles Polish spelling and preserves email searches", () => {
  assert.ok(createLeadSearch(" BOLESLAWIEC ")(null, ["Bolesławiec"]));
  assert.ok(createLeadSearch("lodz")(null, [null, "Łódź"]));
  assert.ok(createLeadSearch("a+b@test.pl")(null, ["A+B@test.pl"]));
  assert.equal(createLeadSearch("jan2")(null, ["Jan"]), false);
});

test("phone search accepts local, international and partial numbers", () => {
  for (const q of ["501222333", "+48 501-222-333", "0048501222333", "222 333"])
    assert.ok(createLeadSearch(q)("501 222-333", []));
  assert.equal(createLeadSearch("501222334")("+48 501 222 333", []), false);
});

test("WhatsApp links normalize Polish numbers and encode the message", () => {
  for (const number of ["501222333", "+48 501-222-333", "0048501222333"])
    assert.equal(getWhatsAppLink(number, "Cześć & ?"), "https://wa.me/48501222333?text=" + encodeURIComponent("Cześć & ?"));
  assert.equal(normalizeWhatsAppNumber("+49 1234567890"), "491234567890");
  for (const number of [undefined, "", "abc", "+48"]) assert.equal(normalizeWhatsAppNumber(number), "");
});
