const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const ts=require('typescript');
function load(path,dependencies={}){
  const code=ts.transpileModule(fs.readFileSync(require.resolve(path),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
  const exports={};
  new Function("exports","require",code)(exports,id=>dependencies[id]);
  return exports;
}
const lib=load('../lib/portfolio.ts');
test("resize respects aspect ratio, portrait photos and small files",()=>{
  assert.deepEqual(lib.dimensions(4032,3024),{width:1800,height:1350});
  assert.deepEqual(lib.dimensions(3000,4000),{width:1350,height:1800});
  assert.deepEqual(lib.dimensions(300,600),{width:300,height:600});
  assert.throws(()=>lib.dimensions(0,200));
});
test("reject oversized files and SVG before decoding",async()=>{
  await assert.rejects(lib.compress({size:31000000,type:'image/jpeg'}));
  await assert.rejects(lib.compress({size:1200,type:'image/svg+xml'}));
});
test("private photo route requires a published project and matching photo",async()=>{
  const project=crypto.randomUUID(),photo=crypto.randomUUID();
  let published=false,downloads=0;
  const query={
    select(){return this;},
    eq(k,v){assert.equal(v,k==="id"?project:true);return this;},
    maybeSingle:async()=>({data:published?{photos:[photo]}:null})
  };
  const db={from:()=>query,storage:{from(bucket){
    assert.equal(bucket,"mpe-portfolio");
    return {download:async key=>{
      downloads++;
      assert.equal(key,project+'/'+photo+'.jpg');
      return {data:new Blob(["jpeg"])};
    }};
  }}};
  const {GET}=load('../app/realizacje/zdjecie/[project]/[photo]/route.ts',{"@/lib/portfolio":lib,"@/lib/supabase/admin":{createAdminClient:()=>db}});
  const get=id=>GET(null,{params:Promise.resolve({project,photo:id})});
  assert.equal((await get(photo)).status,404);
  published=true;
  assert.equal((await get("../private")).status,404);
  assert.equal((await get(crypto.randomUUID())).status,404);
  assert.equal(downloads,0);
  const result=await get(photo);
  assert.equal(result.status,200);
  assert.equal(downloads,1);
  assert.match(result.headers.get("cache-control"),/no-store/);
});
test("canonical base uses configured origin and map contains public pages only",()=>{
  const prev=process.env.NEXT_PUBLIC_SITE_URL;
  try{
    process.env.NEXT_PUBLIC_SITE_URL="https://example.org/";
    const config=load("../lib/metadata.ts");
    assert.equal(config.siteConfig.url,"https://example.org");
    const map=load("../app/sitemap.ts",{"@/lib/metadata":config}).default();
    assert.deepEqual(map.map(x=>x.url),["https://example.org","https://example.org/polityka-prywatnosci"]);
  }finally{if(prev===undefined)delete process.env.NEXT_PUBLIC_SITE_URL;else process.env.NEXT_PUBLIC_SITE_URL=prev;}
});
