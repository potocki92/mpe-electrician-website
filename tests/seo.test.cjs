const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const ts=require("typescript");
function load(path,work){
  const filename=require.resolve(path);
  const out=ts.transpileModule(fs.readFileSync(filename,"utf8"),{
    compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}
  }).outputText;
  const exports={};
  new Function("exports","require",out)(exports,()=>work);
  return exports;
}
const metadata=load("../lib/metadata.ts");
const origin="https://mpeinstalacje.pl";
test("Public pages and robots use the custom domain",()=>{
 assert.equal(metadata.defaultMetadata.metadataBase.origin,origin);
 assert.equal(metadata.defaultMetadata.robots.index,true);
 const robots=load("../app/robots.ts",metadata).default();
 assert.equal(robots.sitemap,origin+"/sitemap.xml");
 assert.ok(robots.rules.disallow.includes("/admin"));
 assert.deepEqual(load("../app/sitemap.ts",metadata).default().map(e=>e.url),[origin,origin+"/polityka-prywatnosci"]);
});
test("Only public routes on the legacy host move permanently",async()=>{
 const config=(await import("../next.config.mjs")).default;
 const redirects=await config.redirects();
 assert.deepEqual(redirects.map(r=>r.source),["/","/polityka-prywatnosci","/sitemap.xml"]);
 for(const rule of redirects){
 const host=new RegExp("^"+rule.has[0].value+"$");
 assert.ok(host.test("v0-electrician-website-design-flame.vercel.app"));
 assert.ok(!host.test("mpeinstalacje.pl"));
 assert.equal(rule.destination,origin+rule.source);
 assert.equal(rule.permanent,true);
 }
});
