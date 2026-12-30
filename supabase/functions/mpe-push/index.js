import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";
import { timingSafeEqual } from "node:crypto";

const db = createClient(Deno.env.get("SUPABASE_URL"),Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"),
  {auth:{persistSession:false,autoRefreshToken:false}});
const allowed = endpoint => {
  const url = new URL(endpoint);
  return url.protocol==="https:" && !url.port && !url.username && !url.password &&
    ["web.push.apple.com","fcm.googleapis.com","updates.push.services.mozilla.com"].includes(url.hostname);
};

const cors = {
  "Access-Control-Allow-Origin":"https://v0-electrician-website-design-flame.vercel.app",
  "Access-Control-Allow-Headers":"authorization, apikey, x-client-info, content-type",
  "Access-Control-Allow-Methods":"POST, OPTIONS",
  "Content-Type":"application/json"
};

async function unreadCount(){
  const {count,error}=await db.from("mpe_alerts").select("id",{count:"exact",head:true})
    .is("read_at",null).is("done_at",null).lte("due_at",new Date().toISOString());
  return error ? undefined : count;
}

async function send(endpoint,keys,payload){
  if(!allowed(endpoint)) throw Error("Unsupported push service");
  const push=webpush.generateRequestDetails({endpoint,keys},JSON.stringify(payload),{TTL:3600,urgency:"high"});
  const result=await fetch(endpoint,{method:"POST",headers:push.headers,body:push.body,redirect:"error",signal:AbortSignal.timeout(10000)});
  await result.body?.cancel();
  return result;
}

async function testDevice(request){
  const reply=(status)=>new Response(JSON.stringify({status}),{headers:cors});
  const jwt=request.headers.get("authorization")?.match(/^Bearer (.+)$/i)?.[1];
  if(!jwt) return new Response(null,{status:401,headers:cors});
  const {data:{user},error}=await db.auth.getUser(jwt);
  if(error || user?.id!=="18bd25fc-b014-4849-a321-9a4000376418") return new Response(null,{status:403,headers:cors});
  try {
    const {endpoint}=await request.json();
    if(typeof endpoint!=="string" || endpoint.length>2048 || !allowed(endpoint)) return reply(400);
    const {data:device}=await db.from("mpe_devices").select("keys").eq("endpoint",endpoint).single();
    if(!device) return reply(404);
    const {data:config}=await db.from("mpe_push_config").select("pub,priv").single();
    webpush.setVapidDetails("https://v0-electrician-website-design-flame.vercel.app",config.pub,config.priv);
    const result=await send(endpoint,device.keys,{kind:"test",id:"mpe-test",unread:await unreadCount()});
    return reply(result.status);
  }catch{return reply(500);}
}

Deno.serve(async request => {
  if(request.method==="OPTIONS") return new Response(null,{headers:cors});
  if(request.method==="POST" && !request.headers.has("x-mpe-token")) return testDevice(request);
  const token = request.headers.get("x-mpe-token") || "";
  const deny = () => new Response(null,{status:403});
  if(request.method!=="POST" || token.length!==72) return deny();
  const {data:config} = await db.from("mpe_push_config").select("*").single();
  const bytes = new TextEncoder();
  if(!config || bytes.encode(token).length!==72 || !timingSafeEqual(bytes.encode(token),bytes.encode(config.token))) return deny();
  if(!config.pub){
    const pair=webpush.generateVAPIDKeys();
    const {error}=await db.from("mpe_push_config").update({pub:pair.publicKey,priv:pair.privateKey}).is("pub",null);
    return new Response(null,{status:error?500:204});
  }
  webpush.setVapidDetails("https://v0-electrician-website-design-flame.vercel.app",config.pub,config.priv);
  const {data:jobs,error}=await db.from("mpe_delivery").select("id,attempts")
    .lte("retry_at",new Date().toISOString()).lt("attempts",5).order("retry_at").limit(15);
  if(error) return new Response(null,{status:500});
  const unread=await unreadCount();
  await Promise.all(jobs.map(async job=>{
    const {data:row}=await db.from("mpe_delivery").update({
      attempts:job.attempts+1,retry_at:new Date(Date.now()+120000*2**job.attempts).toISOString()
    }).eq("id",job.id).eq("attempts",job.attempts)
      .select("endpoint,mpe_devices(keys,leads,reminders),mpe_alerts(id,kind,lead_id,due_at)").maybeSingle();
    if(!row) return;
    const {endpoint,mpe_devices:device,mpe_alerts:alert}=row;
    const remove=()=>db.from("mpe_delivery").delete().eq("id",job.id);
    try {
      if(!allowed(endpoint) || !(alert.kind==="lead"?device.leads:device.reminders)) return await remove();
      const result=await send(endpoint,device.keys,{id:alert.id,kind:alert.kind,lead:alert.lead_id,due:alert.due_at,unread});
      if(result.ok) await remove();
      else if([404,410].includes(result.status)) await db.from("mpe_devices").delete().eq("endpoint",endpoint);
      else console.warn("Push provider status",result.status);
    } catch { console.warn("Push delivery will retry"); }
  }));
  return new Response(null,{status:204});
});
