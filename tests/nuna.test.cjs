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
const { briefing } = load("../lib/nuna.ts");
test("Nuna shows net cash flow separately for each currency and highlights fixes", () => {
  const r = briefing({
    refreshed: "2027-01-01T10:00",
    clients: 1,
    leads: 1,
    overdue: 0,
    accepted_quotes: 0,
    finances: [
      {
        currency: "PLN",
        received: 10000,
        expenses: 1500,
        late: 500,
        due: 1000,
      },
      { currency: "EUR", received: 1100, expenses: 300, late: 0, due: 0 },
    ],
    agenda: [],
    projects: [
      {
        code: "x",
        stage: "active",
        points: 2,
        total: 3,
        done: 1,
        fixes: 1,
        decision: "changes",
      },
    ],
    shopping: [{ code: "y", qty: 150, unit: "m", cost: 500 }],
  });
  assert.equal(r.active, 1);
  assert.equal(r.alerts.length, 5);
  assert.match(r.text, /85,00/);
  assert.match(r.text, /8,00/);
  assert.match(r.text, /1\.5 m/);
  assert.match(r.text, /1 tras/);
});
test("retired plan API cannot call a provider", () => {
  const code = fs.readFileSync(
    require.resolve("../app/api/admin/plan/route.ts"),
    "utf8",
  );
  assert.doesNotMatch(code, /fetch\(|ai-gateway|process.env|import /);
  assert.equal(load("../app/api/admin/plan/route.ts").POST().status, 410);
});
