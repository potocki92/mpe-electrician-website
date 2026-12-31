const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function worker(navigator){
  const handlers={};
  let shown,url;
  const self={navigator,
    addEventListener:(name,fn)=>{handlers[name]=fn},
    registration:{showNotification:(title,options)=>{shown={title,options}}},
    clients:{openWindow:path=>{url=path}}
  };
  vm.runInNewContext(fs.readFileSync(require.resolve("../public/mpe-sw.js"),"utf8"),{self,URLSearchParams});
  return {
    push(data){handlers.push({data:{json:()=>data},waitUntil(){}});return shown},
    click(){handlers.notificationclick({notification:{...shown.options,close(){}},waitUntil(){}});return url}
  };
}

test("lock screen hides lead information and reminder notes",()=>{
  for(const kind of ["lead","reminder"]){
    const sw=worker();
    const item=sw.push({kind,id:"alert",lead:"abc",note:"private note",name:"Test Name"});
    assert.doesNotMatch(JSON.stringify(item),/private note|Test Name/);
    assert.match(item.title,kind==="lead"?/zgłoszenie/:/Przypomnienie/);
    assert.equal(sw.click(),"/admin?lead=abc&alert=alert");
  }
});
test("push deep links stay in the admin panel",()=>{
  const sw=worker();
  sw.push({kind:"lead",lead:"abc&next=evil",id:"123"});
  assert.equal(sw.click(),"/admin?lead=abc%26next%3Devil&alert=123");
});
test("app starts inside admin scope with standalone display",()=>{
  const data=JSON.parse(fs.readFileSync("public/mpe.webmanifest","utf8"));
  assert.equal(data.start_url,"/admin");
  assert.equal(data.scope,"/admin");
  assert.equal(data.display,"standalone");
});

test("home screen badge matches unread count and clears at zero",()=>{
  const counts=[];
  const sw=worker({setAppBadge:n=>counts.push(n),clearAppBadge:()=>counts.push(0)});
  sw.push({kind:"lead",unread:2});
  sw.push({kind:"reminder",unread:3});
  sw.push({kind:"test",unread:0});
  assert.deepEqual(counts,[2,3,0]);
  assert.equal(sw.click(),"/admin");
});
test("unsupported badge does not prevent notification",()=>{
  const sw=worker({});
  assert.match(sw.push({kind:"test",unread:1}).title,/Test/);
});
test("payment alert hides amounts and opens a private settlement",()=>{
  const sw=worker();
  const item=sw.push({kind:"payment",id:"a-b",amount:12345,name:"Test Name"});
  assert.match(item.title,/płatności/);
  assert.doesNotMatch(JSON.stringify(item),/12345|Test Name/);
  assert.equal(sw.click(),"/admin/finanse?alert=a-b");
});
