const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
const api = {};
const code = ts.transpileModule(fs.readFileSync("lib/led-path.ts","utf8"), {
  compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}
}).outputText;
new Function("exports",code)(api);
const { railX, railSegment } = api;

for (const width of [320, 390, 786, 1024, 1440, 1920]) {
  test("LED stays inside the left gutter at " + width + "px", () => {
    const left = Math.max(16, (width - 1280) / 2);
    const x = railX(left);
    assert.ok(x >= 4 && x + 2 < left);
    assert.ok(left - x <= 24);
  });
}

test("single light tracks scroll in both directions and stops at contact", () => {
  const at = y => railSegment(600 - y, 2500 - y, 800, 1900 - y);
  assert.equal(at(0), null);
  assert.deepEqual(at(150), { top: 450, head: 480 });
  assert.deepEqual(at(900), { top: -48, head: 480 });
  assert.equal(at(1900).head, 600);
  assert.equal(at(150).head, 480);
  assert.equal(railSegment(-2000, -100, 800, 0), null);
  assert.equal(railSegment(-1000, 300, 800, 100).head, 300);
});
