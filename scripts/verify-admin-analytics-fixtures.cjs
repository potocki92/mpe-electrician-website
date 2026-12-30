// Emits a rollback-only synthetic-fixture SQL integration test. No production rows are read or written.
// Usage: node scripts/verify-admin-analytics-fixtures.cjs | psql ... -v ON_ERROR_STOP=1
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const Module = require('node:module');
const filename = path.resolve(__dirname,'../lib/analytics/core/summary.ts');
const compiled = ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
const mod = new Module(filename,module); mod.filename=filename; mod.paths=module.paths; mod._compile(compiled,filename);
const {analyticsWindow,buildAnalyticsSummary}=mod.exports;
const events=[],leads=[];
const svcA='00000000-0000-4000-8000-000000000001',svcB='00000000-0000-4000-8000-000000000002',missing='00000000-0000-4000-8000-000000000003';
const services=[{id:svcA,title:'Montaż'},{id:svcB,title:'Pomiary'}];
const makeEvent=(created_at,extra={})=>events.push({id:'e'+events.length,created_at,event_type:'page_view',page:'/',device:'mobile',session_id:'shared',country:'PL',city:'Bolesławiec',region:null,...extra});
const makeLead=(created_at,extra={})=>leads.push({id:'l'+leads.length,created_at,status:'new',deleted_at:null,service_type:[svcA,svcA,svcB],location:'Bolesławiec',client_type:'private',...extra});
const cases=[
  {days:7,cutoff:'2026-12-29T11:30:00Z'},{days:30,cutoff:'2026-12-29T11:30:00Z'},{days:90,cutoff:'2026-12-29T11:30:00Z'},
  {days:7,cutoff:'2026-03-30T12:00:00Z'},{days:7,cutoff:'2026-10-25T18:00:00Z'},
  {days:7,cutoff:'2026-01-01T10:00:00Z'}
];
for(const {days,cutoff} of cases.slice(0,5)){
  const r=analyticsWindow(days,new Date(cutoff));
  for(const [stamp,extra] of [
    [r.start,{}],[r.start+1000,{session_id:'shared',page:'/polityka-prywatnosci',device:'desktop'}],
    [r.end-1000,{session_id:'anonymous',city:' UNKNOWN '}],
    [r.end-2000,{session_id:null,city:'  '}],
    [r.end-3000,{session_id:'',country:null,page:null}],
    [r.end-4000,{event_type:'cta_click'}],[r.end-5000,{event_type:'drawer_open'}],
    [r.end-6000,{event_type:'form_submit'}],[r.end-7000,{event_type:'contact_form_success'}],
    [r.end-8000,{event_type:'admin_auth'}],[r.end-9000,{page:'/admin/analytics'}],
    [r.end,{}],[r.previousStart,{}],[r.previousEnd-1,{session_id:'old'}],[r.previousEnd,{}]
  ])makeEvent(new Date(stamp).toISOString(),extra);
  makeLead(new Date(r.start).toISOString(),{status:'completed'});
  makeLead(new Date(r.end-1000).toISOString(),{status:'unrecognized',service_type:[missing,null],client_type:'business',location:' UNKNOWN '});
  makeLead(new Date(r.end-2000).toISOString(),{status:null,service_type:null,client_type:null});
  makeLead(new Date(r.end-3000).toISOString(),{deleted_at:new Date(r.end-1000).toISOString()});
  makeLead(new Date(r.previousStart).toISOString(),{status:'pending'});
}
for(const city of ['Łódź','Żary','Świdnica','Wrocław','Zgorzelec','ą','A','a','Kraków','Poznań','Gdańsk','Opole','Lublin','Rzeszów']){
  makeEvent('2026-12-28T10:00:00Z',{city,session_id:'rank-'+city});
}
const names=new Map(services.map(s=>[s.id,s.title]));
const expected=cases.map(c=>({...c,summary:buildAnalyticsSummary(events,leads,names,analyticsWindow(c.days,new Date(c.cutoff)))}));
const literal=value=>"'"+JSON.stringify(value).replaceAll("'","''")+"'::jsonb";
let fn=fs.readFileSync(path.resolve(__dirname,'007-contact-analytics.sql'),'utf8').split('-- Explicit grants in the same migration.')[0]
  .replace(/^.*?create or replace function/s, "create or replace function")
  .replaceAll('public.get_admin_analytics_summary','pg_temp.analytics_summary_fixture')
  .replaceAll('public.analytics_events','pg_temp.analytics_events_fixture')
  .replaceAll('public.leads','pg_temp.leads_fixture').replaceAll('public.services','pg_temp.services_fixture');
console.log(`begin;
select set_config('request.jwt.claim.sub','18bd25fc-b014-4849-a321-9a4000376418',true);
create temp table analytics_events_fixture(id text primary key,event_type text,page text,device text,country text,city text,region text,session_id text,created_at timestamptz,flow_id uuid) on commit drop;
create temp table leads_fixture(id text primary key,created_at timestamptz,status text,deleted_at timestamptz,service_type uuid[],location text,client_type text) on commit drop;
create temp table services_fixture(id uuid primary key,title text) on commit drop;
insert into analytics_events_fixture select * from jsonb_to_recordset(${literal(events)}) as x(id text,event_type text,page text,device text,country text,city text,region text,session_id text,created_at timestamptz,flow_id uuid);
insert into leads_fixture select * from jsonb_to_recordset(${literal(leads)}) as x(id text,created_at timestamptz,status text,deleted_at timestamptz,service_type uuid[],location text,client_type text);
insert into services_fixture select * from jsonb_to_recordset(${literal(services)}) as x(id uuid,title text);
${fn}
do $$
declare c jsonb; actual jsonb; wanted jsonb; mismatch text;
begin
  for c in select value from jsonb_array_elements(${literal(expected)}) loop
    actual := pg_temp.analytics_summary_fixture((c->>'days')::integer,(c->>'cutoff')::timestamptz);
    wanted := c->'summary';
    if actual is distinct from wanted then
      select string_agg(key,', ') into mismatch from jsonb_each(wanted) where actual->key is distinct from value;
      raise exception 'Fixture parity mismatch (days %, cutoff %, fields %)',c->>'days',c->>'cutoff',mismatch;
    end if;
  end loop;
end;
$$;
rollback;
select '6 synthetic SQL vs TypeScript fixture cases passed; temporary tables rolled back' as result;`);
