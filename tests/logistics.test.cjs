const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
function load(path, work) {
  const filename = require.resolve(path);
  const out = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;
  const exports = {};
  new Function("exports", "require", out)(exports, () => work);
  return exports;
}
const work = load("../lib/work.ts");
const { balances, overlaps, localTime } = load("../lib/logistics.ts");
const item = { id: "wire", purchase: 350, category: "Przewody" };
const need = (project_id, quantity) => ({
  material_id: item.id,
  project_id,
  quantity,
});
const move = (delta, project_id = null) => ({
  material_id: item.id,
  delta,
  project_id,
});
test("Shared inventory is counted once across projects with returns", () => {
  const [r] = balances(
    [item],
    [move(10000), move(-2500, "a"), move(500, "a")],
    [need("a", 6000), need("b", 7500)],
  );
  assert.equal(r.available, 8000);
  assert.equal(r.required, 11500);
  assert.equal(r.buy, 3500);
  assert.equal(r.cost, 12250);
  assert.equal(r.used("a"), 2000);
});
test("Issuing above a project's budget cannot cancel another project's demand", () => {
  const [r] = balances(
    [item],
    [move(5000), move(-5000, "a")],
    [need("a", 2000), need("b", 1200)],
  );
  assert.equal(r.buy, 1200);
  assert.deepEqual(balances([{ ...item, category: "Robocizna" }], [], []), []);
});
test("Schedule accounts for multi-day jobs, midnight, adjacent slots and cancellation", () => {
  const a = {
    id: "a",
    starts: "2027-01-03T08:00",
    ends: "2027-01-05T00:00",
    state: "working",
  };
  const b = {
    id: "b",
    starts: "2027-01-05T00:00:00",
    ends: "2027-01-05T03:00:00",
    state: "planned",
  };
  assert.equal(overlaps(a, b), false);
  assert.equal(overlaps({ ...a, ends: "2027-01-05T00:01" }, b), true);
  assert.equal(
    overlaps({ ...a, ends: "2027-01-05T01:00" }, { ...b, state: "cancelled" }),
    false,
  );
  assert.equal(work.onDay(a, "2027-01-04"), true);
  assert.equal(work.onDay(a, "2027-01-05"), false);
  assert.equal(localTime(new Date("2027-01-03T23:15Z")), "2027-01-04T00:15");
  assert.equal(localTime(new Date("2027-07-03T23:15Z")), "2027-07-04T01:15");
});
