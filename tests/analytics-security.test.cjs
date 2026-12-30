const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const ts = require('typescript');
const Module = require('node:module');
const { NextRequest } = require('next/server');
function load(relative, mocked = {}) {
  const filename = path.resolve(__dirname, '..', relative);
  const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true } }).outputText;
  const mod = new Module(filename, module); mod.filename = filename; mod.paths = module.paths;
  const original = mod.require.bind(mod); mod.require = id => Object.hasOwn(mocked,id) ? mocked[id] : original(id);
  mod._compile(compiled, filename); return mod.exports;
}
const publicEvents = load('lib/analytics/core/public-events.ts');
const request = load('lib/analytics/server/request.ts', {'../core/public-events':publicEvents});
const { analyticsNetwork, analyticsClientKey } = load('lib/analytics/server/rate-limit.ts', {'@/lib/supabase/admin':{}});
const delivery = load('lib/analytics/core/delivery-error.ts');
const event = {event:'page_view',page:'/',device:'mobile',sessionId:'00000000-0000-4000-8000-000000000001',eventId:'00000000-0000-4000-8000-000000000002'};
const origin = 'https://mpe.example.invalid';
const makeRequest = (payload, headers={}) => new NextRequest(origin+'/api/analytics', { method:'POST', headers:{ 'Content-Type':'application/json', origin, ...headers }, body:JSON.stringify(payload) });
test('IP keys are pseudonymous, canonicalize IPv6 /64 and mapped IPv4', () => {
  assert.equal(analyticsNetwork('2001:0db8:0:1:abcd::1'), analyticsNetwork('2001:db8:0:1::2'));
  assert.notEqual(analyticsNetwork('2001:db8:0:1::2'), analyticsNetwork('2001:db8:0:2::2'));
  assert.equal(analyticsNetwork('::ffff:192.0.2.9'), '192.0.2.9');
  assert.equal(analyticsNetwork('fe80::1%eth0'),null);
  assert.equal(analyticsNetwork('bad address'),null);
  const headers = new Headers({'x-vercel-forwarded-for':'192.0.2.9','x-forwarded-for':'198.51.100.1','x-real-ip':'203.0.113.1'});
  const baseline = analyticsClientKey(headers,'test-secret',true);
  assert.match(baseline,/^[a-f0-9]{64}$/);
  assert.equal(baseline,analyticsClientKey(new Headers({'x-vercel-forwarded-for':'192.0.2.9'}),'test-secret',true));
  assert.equal(analyticsClientKey(headers,'test-secret',false),analyticsClientKey(new Headers(),'test-secret',false));
  assert.notEqual(baseline,analyticsClientKey(headers,'other-secret',true));
});
test('body validation rejects wrong media type, malformed, oversized and mixed-invalid batches', async () => {
  assert.deepEqual(await request.readAnalyticsEvents(makeRequest([event])),[event]);
  for (const [payload,headers,status] of [
    [[event],{'Content-Type':'application/json-malicious'},415],
    [[event],{'Content-Encoding':'gzip'},415],
    [[event],{'Content-Length':'9999999'},413],
    [[],{},400], [Array(21).fill(event),{},400], [[event,{...event,page:'/admin'}],{},400]
  ]) await assert.rejects(request.readAnalyticsEvents(makeRequest(payload,headers)),e=>e.status===status);
  // Actual streamed bytes, not just Content-Length.
  const body = new ReadableStream({ start(c) { c.enqueue(new Uint8Array(17000)); c.close(); } });
  const oversized = new Request(origin, {method:'POST',headers:{'content-type':'application/json'},body,duplex:'half'});
  await assert.rejects(request.readAnalyticsEvents(oversized),e=>e.status===413);
});
test('route reserves quota before writing, rejects cross-site, and fails closed', async () => {
  let writes=0, calls=0, retry=0, fail=false;
  const {POST}=load('app/api/analytics/route.ts',{
    '@/lib/analytics/server/analytics.server':{storePublicAnalyticsEvents:async()=>{writes++;}},
    '@/lib/analytics/server/rate-limit':{reserveAnalyticsBudget:async(_h,n)=>{calls++;assert.equal(n,1);if(fail)throw Error('offline');return retry;}},
    '@/lib/analytics/server/request':request
  });
  assert.equal((await POST(makeRequest([event],{origin:'https://other.invalid'}))).status,403);
  assert.equal((await POST(makeRequest([event,{...event,device:'bad'}]))).status,400);
  assert.equal(calls,0);
  assert.equal((await POST(makeRequest([event]))).status,200);assert.equal(writes,1);
  retry=23;
  const limited=await POST(makeRequest([event]));assert.equal(limited.status,429);assert.equal(limited.headers.get('retry-after'),'23');assert.equal(writes,1);
  fail=true;
  const unavailable=await POST(makeRequest([event]));assert.equal(unavailable.status,503);assert.equal(unavailable.headers.get('retry-after'),'30');assert.equal(writes,1);
});
test('Retry-After is respected and permanent failures are discarded', () => {
  assert.equal(delivery.parseRetryAfter('60'),60_000);
  assert.equal(delivery.parseRetryAfter('invalid'),0);
  assert.equal(delivery.parseRetryAfter('Wed, 30 Dec 2026 10:00:20 GMT',Date.parse('2026-12-30T10:00:00Z')),20000);
  assert.equal(delivery.analyticsRetryDelay(new delivery.AnalyticsDeliveryError(429,90000),1),90000);
  assert.equal(delivery.analyticsRetryDelay(new Error(),10),60000);
  assert.equal(new delivery.AnalyticsDeliveryError(429).permanent,false);
  assert.equal(new delivery.AnalyticsDeliveryError(400).permanent,true);
});
