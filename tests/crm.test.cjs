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
const crm = load("../lib/crm.ts", work);
test("pulpit: rozdziela waluty, etapy i odwołane wizyty", () => {
  const job = {
    starts: "2026-12-31T09:00",
    ends: "2026-12-31T10:00",
    state: "planned",
  };
  const stats = crm.overview(
    {
      projects: ["estimate", "active", "done", "cancelled"].map((stage) => ({
        stage,
      })),
      orders: [
        { currency: "PLN", total: 8500, paid: 500 },
        { currency: "EUR", total: 600, paid: 300 },
      ],
      jobs: [job, { ...job, state: "cancelled" }],
    },
    "2026-12-31",
  );
  assert.deepEqual(stats, {
    active: 1,
    estimates: 1,
    today: [job],
    due: { PLN: 8000, EUR: 300 },
  });
});
const out = ts.transpileModule(
  fs.readFileSync("components/admin/Records.tsx", "utf8"),
  {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX,
    },
  },
).outputText;
const api = {};
new Function("exports", "require", out)(api, (n) =>
  n === "@/lib/crm" ? crm : n === "react/jsx-runtime" ? require(n) : {},
);
const input = {
  sourceId: "lead",
  choice: "",
  person: { name: "Test", phone: "", email: "" },
  title: "Dom",
  address: "Test",
  notes: "",
  isClient: false,
  stage: "active",
};
test("nowy i istniejący klient używają atomowego zapisu zgłoszenia", async () => {
  for (const choice of ["", "existing"]) {
    const db = {
      rpc: async (name, args) => {
        assert.equal(name, "mpe_convert_lead");
        assert.equal(args.p_client, choice || null);
        assert.equal(args.p_lead, "lead");
        return { data: "id1" };
      },
    };
    assert.equal(
      await api.saveRecord(db, { ...input, choice }),
      "/admin?view=projects&id=id1",
    );
  }
});
test("duplikat nie powoduje ponownego zapisu", async () => {
  let calls = 0;
  await assert.rejects(
    api.saveRecord(
      {
        rpc: async () => {
          calls++;
          return { error: { code: "23505" } };
        },
      },
      input,
    ),
    { code: "23505" },
  );
  assert.equal(calls, 1);
});
test("edycja istniejącego projektu nie zmienia klienta", async () => {
  const db = {
    from(table) {
      assert.equal(table, "mpe_projects");
      return this;
    },
    update(fields) {
      assert.equal(fields.stage, "active");
      assert.ok(!("client_id" in fields));
      return this;
    },
    eq(k, v) {
      assert.equal(k, "id");
      assert.equal(v, "p1");
      return this;
    },
    select() {
      return this;
    },
    single() {
      return { data: { id: "p1" } };
    },
  };
  assert.equal(
    await api.saveRecord(db, { ...input, sourceId: undefined, target: "p1" }),
    "/admin?view=projects&id=p1",
  );
});
