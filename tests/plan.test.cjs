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
const plan = load("../lib/plan.ts");
const route = {
  id: "1",
  kind: "socket",
  circuit: "Q02",
  photo: "a",
  path: [
    { x: 0, y: 0 },
    { x: 0.5, y: 0.25 },
    { x: 1, y: 1 },
  ],
};
const floors = [
  { id: "g", marks: [route], image: "b" },
  { id: "u", marks: [] },
];
test("Zoomed and scrolled board retains relative positions", () => {
  for (const z of [1, 1.5, 6, 12]) {
    assert.deepEqual(
      plan.locate(-25 + 200 * z, -15 + 50 * z, {
        left: -25,
        top: -15,
        width: 400 * z,
        height: 200 * z,
      }),
      route.path[1],
    );
  }
  assert.deepEqual(
    plan.locate(600, -20, { left: 0, top: 0, width: 400, height: 200 }),
    { x: 1, y: 0 },
  );
});
test("Moving a bend preserves route endpoints, undo state and the other floor", () => {
  const m = plan.moveVertex(route, 1, { x: 0.2, y: 0.6 });
  const out = plan.updateMark(floors, "g", m);
  assert.equal(out[1], floors[1]);
  assert.equal(out[0].marks.length, 1);
  assert.equal(m.path[0], route.path[0]);
  assert.equal(m.path[2], route.path[2]);
  assert.equal(route.path[1].x, 0.5);
  assert.equal(out[0].marks[0].path[1].x, 0.2);
});
test("Layers and circuit filters combine", () => {
  assert.ok(plan.visible(route, [], "Q02"));
  assert.ok(!plan.visible(route, ["socket"], "Q02"));
  assert.ok(!plan.visible(route, [], "Q01"));
});
test("Plan images are scoped to projects and retained until unreferenced", () => {
  const key = "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa.jpg";
  assert.notEqual(plan.planKey("a", key), plan.planKey("b", key));
  assert.throws(() => plan.planKey("a", "../" + key));
  assert.deepEqual(
    [...plan.assets(plan.updateMark(floors, "g", route, true))],
    ["b"],
  );
  assert.deepEqual([...plan.assets(floors)], ["b", "a"]);
});
test("Writes retain project identity and increment revision", () => {
  const row = plan.planWrite("p", 7, floors);
  assert.equal(row.project_id, "p");
  assert.equal(row.revision, 8);
  assert.equal(row.floors, floors);
});

test("DIN layout enforces rail edges and collisions, permits moving an existing device", () => {
  const d = { id: "a", row: 0, start: 2, width: 2 };
  const c = { rows: 2, cols: 12, devices: [d] };
  assert.equal(plan.fits(c, { ...d, start: 3 }), true);
  for (const [row, start, ok] of [
    [0, 0, true],
    [0, 1, false],
    [0, 3, false],
    [0, 4, true],
    [1, 2, true],
    [1, 11, false],
    [2, 1, false],
    [0, -1, false],
  ])
    assert.equal(plan.fits(c, { ...d, id: "b", row, start }), ok);
});
test("project cabinet survives removing first floor, without mutating undo state", () => {
  const c = { rows: 3, cols: 18, devices: [] };
  const next = plan.removeFloor([{ ...floors[0], cabinet: c }, floors[1]], "g");
  assert.equal(next[0].cabinet, c);
  assert.equal(floors[1].cabinet, undefined);
});
test("counts routes separately and excludes notes/photos", () => {
  const m = { ...route, room: "Pokój", note: "private" };
  const pt = { ...m, path: [m.path[0]] };
  const info = plan.inventory({ name: "Parter", marks: [m, pt, pt] });
  assert.deepEqual(info.items, [
    ["trasa", "Gniazdo 230 V", "Pokój", "Q02", 1],
    ["punkt", "Gniazdo 230 V", "Pokój", "Q02", 2],
  ]);
});
test("work status history is immutable and repeat taps are ignored", () => {
  const done = plan.progress(route, "Wykonane");
  assert.equal(plan.stage(route), "Zaplanowane");
  assert.equal(plan.progress(done, "Wykonane"), done);
  assert.equal(plan.progress(done, "Do poprawy").history.length, 2);
});
test("quote separates points, measured cables and DIN items; missing lengths block totals", () => {
  const m = { ...route, wire: "YDY", meters: 3.25 };
  const f = {
    marks: [m, { ...m, path: [m.path[0]] }],
    cabinet: { devices: [{ type: "MCB" }] },
  };
  const rows = plan.quantities([f]);
  assert.deepEqual(
    rows.map((x) => x.qty),
    [325, 100, 100],
  );
  const rates = Object.fromEntries(
    rows.map((r) => [r.key, { labor: 200, material: 400 }]),
  );
  const total = plan.estimate([f], rates);
  assert.equal(total.materials, 2100);
  assert.equal(total.labor, 1050);
  assert.equal(total.incomplete, 0);
  assert.equal(
    plan.estimate([{ marks: [{ ...m, meters: undefined }] }], rates).incomplete,
    1,
  );
  assert.equal(plan.estimate([f], {}).incomplete, 3);
});
const offline = load("../lib/offline.ts", plan);
test("offline packs exclude personal fields and retain individual changes", () => {
  const f = [
    {
      name: "Parter",
      image: "secret",
      marks: [{ ...route, wire: "YDY", note: "secret", photo: "secret" }],
    },
  ];
  const p = offline.prepare("p", "B", 1, f);
  assert.ok(!JSON.stringify(p).includes("secret"));
  p.tasks[0].events = [
    { at: "2026-12-01T10:00:00Z", state: "W trakcie" },
    { at: "2026-12-01T11:00:00Z", state: "Wykonane" },
  ];
  const saved = offline.merge(p, f, {});
  assert.equal(saved[0].marks[0].history.length, 2);
  assert.equal(saved[0].marks[0].note, "secret");
  assert.equal(offline.merge(p, saved, {})[0].marks[0].history.length, 2);
  assert.equal(f[0].marks[0].history, undefined);
});
test("offline sync requires a choice for conflicting statuses and missing tasks", () => {
  const f = [{ name: "Parter", marks: [{ ...route, wire: "YDY" }] }];
  const p = offline.prepare("p", "B", 1, f);
  p.tasks[0].events = [{ at: new Date().toISOString(), state: "Wykonane" }];
  const other = [
    { ...f[0], marks: [plan.progress(f[0].marks[0], "Do poprawy")] },
  ];
  assert.throws(() => offline.merge(p, other, {}));
  assert.throws(() => offline.merge(p, [], { 1: "local" }));
  assert.deepEqual(offline.merge(p, [], { 1: "server" }), []);
  assert.equal(
    plan.stage(offline.merge(p, other, { 1: "server" })[0].marks[0]),
    "Do poprawy",
  );
  assert.equal(
    plan.stage(offline.merge(p, other, { 1: "local" })[0].marks[0]),
    "Wykonane",
  );
});

test("electrical plans exclude utility layers from editing and pricing on import and reload", () => {
  const {nativeFloors} = load("../components/admin/plan/InstallationView.tsx");
  const model = {
    points: [["mep-d-floor","drain",0],["mep-u-floor","heating_loop",0],
      ["4","light",1],["mep-h-floor","power",2]].map(([layer,kind,q],i) =>
      ({id:String(i),map:"floor",layer,kind,q,x:300,y:400})),
    layers:["4","mep-d-floor","mep-u-floor","mep-h-floor"].map(id=>({id,name:id,map:"floor"})),
    circuits:[], routes:[]
  };
  const g = {assignments:{}, rooms:{}, links:{}, backgrounds:{}, din:{rows:[{capacity:24}],modules:[]}};
  const floors = nativeFloors(model,g);
  const old = {...floors[0],layers:{"4":"4","attic-water":"Water"},
    marks:[...floors[0].marks,{layer:"attic-water",kind:"drain",circuit:""}]};
  for(const f of [floors[0],nativeFloors({mpeFloors:[old]},g)[0]]) {
    assert.deepEqual(Object.keys(f.layers),["4"]);
    assert.deepEqual(f.marks.map(m=>m.circuit),["Q01","Q02"]);
    assert.equal(plan.quantities([f]).length,2);
  }
  for(const kind of ["drain","heat","water","air"]) assert.ok(!plan.kinds.includes(kind));
});

const sim = load("../components/admin/plan/simulation.ts");
const point = (id,x,room,circuit,kind="light") =>
  ({id,kind,room,circuit,path:[{x,y:0.5}],note:""});
const channel = (name,...ids) => ({name,ids});
test("coincident switches share distinct room keys regardless of paint order or filters",()=>{
  const keys=[channel("Hall","h1","h2"),channel("Living","l"),channel("Dining","d"),channel("Kitchen","k")];
  const controls=[keys,[keys[3]],[channel("Hall lamps","h2","h1")]].map((channels,i)=>
    ({...point("s"+i,0,"living",i===2?"Q01":"Q02","switch"),channels}));
  const lamps=[point("l",.1,"living","Q02"),point("d",.2,"living","Q02"),point("k",.3,"kitchen","Q02"),
    point("h1",.4,"hall","Q01"),point("h2",.5,"hall","Q01")];
  for (const order of [controls,[...controls].reverse()]) {
    const all=[...order,...lamps];
    const panel=marks=>sim.simulationMarks(marks).filter(m=>m.channels);
    assert.equal(panel(all).length,1);
    assert.deepEqual(panel(all)[0].channels.map(c=>c.name),["Living","Dining","Hall","Kitchen"]);
    assert.deepEqual(panel(all.filter(m=>m.room==="living"))[0].channels.map(c=>c.name),["Living","Dining"]);
    assert.deepEqual(panel(all.filter(m=>m.circuit==="Q02"))[0].channels.map(c=>c.name),["Living","Dining","Kitchen"]);
    assert.equal(panel(all.filter(m=>m.id!=="k"))[0].channels.length,3);
    for(const ch of panel(all)[0].channels) {
      const current=lamps.filter(l=>ch.ids.includes(l.id));
      const state=sim.changePoints(current,[],[]);
      assert.deepEqual(state,ch.ids);
      assert.deepEqual(sim.changePoints(current,state,[]),[]);
      assert.deepEqual(sim.changePoints(current,[],["Q01","Q02"]),[]);
    }
  }
});
test("individual outlet simulation stays independent from shared breaker and lamps",()=>{
  const one=point("a",.1,"room","Q05","socket"),two=point("b",.2,"room","Q05","double");
  const flipped=sim.changePoints([one],["lamp"],[]);
  assert.deepEqual(flipped,["lamp","a"]);
  assert.equal(sim.isOn(one,flipped,[]),false);
  assert.equal(sim.isOn(two,flipped,[]),true);
  assert.equal(sim.isOn(two,flipped,["Q05"]),false);
  assert.deepEqual(sim.changePoints([one],flipped,["Q05"]),flipped);
  assert.deepEqual(sim.changePoints([one],flipped,[]),["lamp"]);
});
