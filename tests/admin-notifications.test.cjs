const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function worker(){
  const handlers={};
  let shown,url;
  const self={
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
