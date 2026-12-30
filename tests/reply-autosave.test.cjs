const test = require("node:test");
const ts = require("typescript");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

test("typing during draft insert keeps the new text and updates the same draft", async () => {
  const component = fs.readFileSync(require.resolve("../components/admin/leads/LeadReplyComposer.tsx"),"utf8");
  const code = ts.transpileModule(component,{compilerOptions:{
    module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX
  }}).outputText;
  let pos,field,timer,resolve;
  const requests=[],state=[],effects=[],pending=[];
  const ui=(type,p)=>{if(type==="textarea")field=p;return p};
  const mocks={
    jsx:ui,jsxs:ui,
    useState(v){
      const i=pos++;
      if(!(i in state))state[i]=v;
      return [state[i],x=>state[i]=typeof x==="function"?x(state[i]):x];
    },
    useRef(v){const i=pos++;return state[i]??={current:v}},
    useCallback(f){return f},
    useEffect(fn,d){
      const i=pos++;
      if(!effects[i]||d.some((x,j)=>x!==effects[i].d[j]))pending.push(()=>{
        effects[i]?.stop?.();
        effects[i]={d,stop:fn()};
      });
    },
    listLeadReplies:async()=>[],
    saveLeadDraft(lead,subject,body,id){
      requests.push([lead,body,id]);
      return new Promise(done=>resolve=()=>done({id:"one",body,subject,state:"draft",created_at:new Date().toISOString()}));
    }
  };
  const mod={};
  const window={setTimeout(fn){timer=fn;return fn},clearTimeout(fn){if(timer===fn)timer=null}};
  vm.runInNewContext(code,{exports:mod,require:()=>mocks,window,document:new EventTarget(),fetch:async()=>({ok:false})});
  function render(){
    pos=0;
    mod.LeadReplyComposer({lead:{id:"test",email:"test@example.com"}});
    pending.splice(0).forEach(f=>f());
  }
  render();
  await new Promise(setImmediate);
  render();
  field.onChange({target:{value:"A"}});
  render();
  const first=timer();
  render();
  assert.equal(field.disabled,false);
  field.onChange({target:{value:"AB"}});
  render();
  resolve();
  await first;
  render();
  assert.equal(field.value,"AB");
  const next=timer();
  resolve();
  await next;
  render();
  assert.deepEqual(requests,[["test","A",undefined],["test","AB","one"]]);
  assert.equal(timer,null);
});
