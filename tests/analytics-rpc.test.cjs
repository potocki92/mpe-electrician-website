const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const ts = require('typescript');
const Module = require('node:module');
function load(relative, mocked = {}) {
  const filename = path.resolve(__dirname, '..', relative);
  const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true } }).outputText;
  const mod = new Module(filename, module); mod.filename = filename; mod.paths = module.paths;
  const original = mod.require.bind(mod); mod.require = id => Object.hasOwn(mocked,id) ? mocked[id] : original(id);
  mod._compile(compiled, filename); return mod.exports;
}
const { analyticsWindow, buildAnalyticsSummary } = load('lib/analytics/core/summary.ts');
const summary = buildAnalyticsSummary([],[],new Map(),analyticsWindow(7,new Date('2026-12-29T11:30:00Z')));
function mockClient(response) {
  const calls = [];
  const query = {
    then: (resolve,reject) => Promise.resolve(response).then(resolve,reject),
    abortSignal(signal) { calls.push(['signal',signal]); return this; },
  };
  const mod = load('lib/supabase/analytics-queries.ts', {'./client':{createClient:()=>({
    rpc(name,args) { calls.push(['rpc',name,args]); return query; },
    from() { throw new Error('Raw table reads are forbidden for analytics summary'); }
  })}});
  return { ...mod,calls };
}
test('analytics is exactly one owner-session RPC, with no raw table reads', async () => {
  const { getAnalyticsSummary,calls } = mockClient({data:summary,error:null});
  const controller = new AbortController();
  assert.deepEqual(await getAnalyticsSummary(7,controller.signal),summary);
  assert.deepEqual(calls,[['rpc','get_admin_analytics_summary',{p_days:7}],['signal',controller.signal]]);
});
test('invalid period or already aborted request never calls the database', async () => {
  const { getAnalyticsSummary,calls } = mockClient({data:summary,error:null});
  await assert.rejects(getAnalyticsSummary(1),/Invalid analytics period/);
  const controller = new AbortController(); controller.abort();
  await assert.rejects(getAnalyticsSummary(7,controller.signal),e=>e.name==='AbortError');
  assert.equal(calls.length,0);
});
test('database error or malformed/incomplete result fails instead of returning empty metrics', async () => {
  const bad = new Error('permission denied');
  await assert.rejects(mockClient({data:null,error:bad}).getAnalyticsSummary(7),bad);
  await assert.rejects(mockClient({data:{...summary,truncated:true},error:null}).getAnalyticsSummary(7),/Invalid analytics summary/);
  await assert.rejects(mockClient({data:{...summary,series:[]},error:null}).getAnalyticsSummary(7),/Invalid analytics summary/);
  await assert.rejects(mockClient({data:{...summary,metrics:{...summary.metrics,pageViews:-1}},error:null}).getAnalyticsSummary(7),/Invalid analytics summary/);
});
test('supports all calendar lengths, complete empty rankings and nonnegative counts', () => {
  const { isAnalyticsSummary } = mockClient({});
  for (const days of [7,30,90]) {
    const data = buildAnalyticsSummary([],[],new Map(),analyticsWindow(days,new Date('2026-10-25T18:00:00Z')));
    assert.equal(isAnalyticsSummary(data,days),true);
  }
  assert.equal(isAnalyticsSummary({...summary,services:[{label:'Bad',value:'1'}]},7),false);
  assert.equal(isAnalyticsSummary({...summary,period:{...summary.period,refreshedAt:'bad'}},7),false);
});
