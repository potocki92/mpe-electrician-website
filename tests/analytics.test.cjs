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
const { parsePublicEvent, publicPage } = load('lib/analytics/core/public-events.ts');
const event = (id, created_at, extra = {}) => ({id,created_at,event_type:'page_view',page:'/',device:'mobile',session_id:'session-a',country:'PL',city:null,region:null,...extra});
const lead = (id,created_at,extra={}) => ({id,created_at,status:'new',deleted_at:null,service_type:['a','a'],location:'Bolesławiec',client_type:'private',...extra});
const iso = n => new Date(n).toISOString();
test('same elapsed time of the last day in Warsaw, with fixed range and cutoff', () => {
  const range = analyticsWindow(7,new Date('2026-12-29T11:30:00Z'));
  assert.equal(iso(range.start),'2026-12-22T23:00:00.000Z');
  assert.equal(iso(range.previousStart),'2026-12-15T23:00:00.000Z');
  assert.equal(iso(range.previousEnd),'2026-12-22T11:30:00.000Z');
  assert.equal(range.today,'2026-12-29');
  assert.throws(()=>analyticsWindow(0,new Date()));
});
test('Warsaw DST calendar and day grouping', () => {
  const range = analyticsWindow(7,new Date('2026-03-30T12:00:00Z'));
  assert.equal(iso(range.start),'2026-03-23T23:00:00.000Z');
  const summary=buildAnalyticsSummary([event('a','2026-03-29T22:30:00Z')],[],new Map(),range);
  assert.equal(summary.series.length,7);
  assert.equal(summary.series.find(x=>x.date==='2026-03-30').views,1);
});
test('distinct views and sessions, no admin data, no future or duplicate rows', () => {
  const range=analyticsWindow(7,new Date('2026-12-29T11:30:00Z'));
  const current='2026-12-29T09:00:00Z';
  const rows=[event('1',current),event('1',current),event('2',current),event('3',current,{session_id:'session-b'}),event('4',current,{page:'/admin/analytics'}),event('5','2026-12-29T12:00:00Z'),event('6','2026-12-22T10:00:00Z'),event('7','2026-12-22T13:00:00Z'),event('8',current,{event_type:'form_submit'})];
  const summary=buildAnalyticsSummary(rows,[],new Map(),range);
  assert.equal(summary.metrics.pageViews,3);
  assert.equal(summary.metrics.sessions,2);
  assert.equal(summary.previous.pageViews,1);
  assert.equal(summary.actions.find(x=>x.label==='Próby wysłania formularza').value,1);
});
test('all statuses sum to active leads; trash and duplicate services excluded', () => {
  const range=analyticsWindow(7,new Date('2026-12-29T11:30:00Z'));
  const created='2026-12-29T09:00:00Z';
  const rows=[lead('1',created,{status:'completed'}),lead('2',created,{status:'pending'}),lead('3',created,{status:'unrecognized'}),lead('4',created,{deleted_at:created})];
  const result=buildAnalyticsSummary([],rows,new Map([['a','Montaż']]),range);
  assert.equal(result.metrics.leads,3);
  assert.equal(result.statusSplit.reduce((sum,row)=>sum+row.value,0),3);
  assert.equal(result.totalTrashed,1);
  assert.deepEqual(result.services,[{label:'Montaż',value:3}]);
});
const sessionId='00000000-0000-4000-8000-000000000001',eventId='00000000-0000-4000-8000-000000000002';
const valid={event:'page_view',page:'/',device:'desktop',sessionId,eventId};
test('public event contract strips extra fields, retains idempotency key and blocks admin or malformed values', () => {
  assert.deepEqual(parsePublicEvent({...valid,email:'test@example.invalid',geo:{city:'fake'}}),valid);
  for(const payload of [{...valid,event:'admin_auth'},{...valid,page:'/admin'},{...valid,page:'/?email=test'},{...valid,eventId:'invalid'},{...valid,sessionId:'invalid'},{...valid,device:'invalid'}]) assert.equal(parsePublicEvent(payload),null);
  assert.equal(publicPage('/polityka-prywatnosci/'),'/polityka-prywatnosci');
  assert.equal(parsePublicEvent({...valid,eventId:undefined}).eventId,undefined);
});
test('server uses existing UUID primary key, does not overwrite on retry', async () => {
  const writes=[];
  const { storePublicAnalyticsEvents }=load('lib/analytics/server/analytics.server.ts',{'@/lib/supabase/admin':{createAdminClient:()=>({from:table=>({upsert:async(rows,opts)=>{writes.push({table,rows,opts});return {error:null};}})})}});
  const geo={country:'PL',region:'unknown',city:'unknown'};
  await storePublicAnalyticsEvents([valid],geo);await storePublicAnalyticsEvents([valid],geo);
  assert.equal(writes[0].table,'analytics_events');assert.deepEqual(writes[0].opts,{onConflict:'id',ignoreDuplicates:true});
  assert.equal(writes[0].rows[0].id,eventId);assert.deepEqual(writes[0].rows,writes[1].rows);
});
test('session renews after inactivity and clears on withdrawal', () => {
  const values=new Map();
  const originalDate=Date.now;
  const oldStorage=globalThis.sessionStorage;
  let now=100000;
  globalThis.sessionStorage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};
  Date.now=()=>now;
  try {
    const {getSessionId,clearAnalyticsSession}=load('lib/analytics/client/session.client.ts');
    const before=getSessionId();now+=1000;assert.equal(getSessionId(),before);
    now+=30*60*1000;const after=getSessionId();assert.notEqual(after,before);
    clearAnalyticsSession();assert.notEqual(getSessionId(),after);
  } finally {Date.now=originalDate;if(oldStorage===undefined)delete globalThis.sessionStorage;else globalThis.sessionStorage=oldStorage;}
});

test("clicks contain no destination or personal fields, form steps require a random flow ID",()=>{
  const base={page:"/",sessionId:crypto.randomUUID(),device:"mobile"};
  for(const name of ["phone_click","whatsapp_click"]){
    assert.deepEqual(parsePublicEvent({...base,event:name,phone:"private",href:"private",flowId:"bad"}),
      {...base,event:name,eventId:undefined});
  }
  assert.equal(parsePublicEvent({...base,event:"form_started",flowId:"some client name"}),null);
  const flowId=crypto.randomUUID();
  assert.deepEqual(parsePublicEvent({...base,event:"form_contact",flowId,message:"private"}),
    {...base,event:"form_contact",flowId,eventId:undefined});
});
test("contact report groups attempts independently of session, completion wins and 30 min is abandoned",()=>{
  const range=analyticsWindow(7,new Date("2026-12-30T12:00:00Z"));
  const events=[];
  function add(flow_id,event_type,mins){
    events.push(event(String(events.length),iso(range.end-mins*60000),{flow_id,event_type}));
  }
  for(const id of ["a","b","c","d","e"]) add(id,"form_started",60);
  add("a","form_started",30);
  add("b","form_details",32);
  add("c","form_contact",33);
  add("c","form_details",31);
  add("d","form_completed",31);
  add("e","form_details",29);
  add(null,"phone_click",1);add(null,"whatsapp_click",2);
  assert.deepEqual(buildAnalyticsSummary([...events,events.at(-1)],[],new Map(),range).contact,
    {phone:1,whatsapp:1,started:5,active:1,completed:1,scope:1,details:1,contact:1});
});
test("flow tracks only consented actions and starts a fresh attempt after success",()=>{
  const recorded=[];
  let consent=false;
  const {contactProgress}=load("lib/analytics/client/contact-flow.ts",{
    "./consent.client":{hasAnalyticsConsent:()=>consent},
    "./event.client":{trackEvent:e=>recorded.push(e)},
    "./session.client":{getSessionId:()=>"session"}
  });
  contactProgress(1);assert.equal(recorded.length,0);
  consent=true;
  for(const step of [0,0,1,1,2,1,2,"done",0]) contactProgress(step);
  assert.deepEqual(recorded.map(e=>e.event),["form_started","form_details","form_contact","form_completed","form_started"]);
  assert.equal(recorded[0].flowId,recorded[3].flowId);
  assert.notEqual(recorded[0].flowId,recorded[4].flowId);
});
