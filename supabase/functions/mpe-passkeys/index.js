import {createClient} from "npm:@supabase/supabase-js@2";
import {generateAuthenticationOptions,generateRegistrationOptions,verifyRegistrationResponse,verifyAuthenticationResponse} from "npm:@simplewebauthn/server@13.2.2";
import {Buffer} from "node:buffer";

const owner="18bd25fc-b014-4849-a321-9a4000376418";
const rpID="v0-electrician-website-design-flame.vercel.app";
const expectedOrigin="https://"+rpID;
const url=Deno.env.get("SUPABASE_URL");
const options={auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}};
const admin=createClient(url,Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"),options);
const headers={"Access-Control-Allow-Origin":expectedOrigin,
  "Access-Control-Allow-Headers":"authorization, apikey, x-client-info, content-type",
  "Access-Control-Allow-Methods":"POST, OPTIONS","Content-Type":"application/json","Cache-Control":"no-store"};
const reply=(data,status=200)=>new Response(JSON.stringify(data),{status,headers});
const fail=()=>reply({error:"denied"},403);
const valid=id=>typeof id==="string"&&/^[a-zA-Z0-9_-]{1,1400}$/.test(id);
const encode=bytes=>Buffer.from(bytes).toString("base64url");
const decode=value=>new Uint8Array(Buffer.from(value,"base64url"));
const userID=new TextEncoder().encode(owner);

async function authorize(req,fresh){
  const token=req.headers.get("authorization")?.match(/^Bearer (.+)$/i)?.[1];
  if(!token)return false;
  const {data,error}=await admin.auth.getUser(token);
  if(error||data.user?.id!==owner)return false;
  if(!fresh)return true;
  const claims=JSON.parse(Buffer.from(token.split(".")[1],"base64url").toString("utf8"));
  return claims.amr?.some(a=>a.method==="password" && a.timestamp>=Date.now()/1000-300);
}
async function begin(purpose,publicKey){
  const {data:ref,error}=await admin.rpc("mpe_begin_challenge",{operation:purpose,nonce:publicKey.challenge});
  return !error&&ref?reply({ref,publicKey}):reply({error:"busy"},429);
}
async function consume(ref,purpose){
  if(typeof ref!=="string"||!/^[a-f0-9-]{36}$/i.test(ref))return;
  const {data}=await admin.from("mpe_challenges").delete().eq("id",ref).eq("purpose",purpose)
    .gt("created_at",new Date(Date.now()-180000).toISOString()).select("challenge").maybeSingle();
  return data?.challenge;
}

Deno.serve(async req=>{
  if(req.headers.get("origin")!==expectedOrigin)return fail();
  if(req.method==="OPTIONS")return new Response(null,{headers});
  if(req.method!=="POST"||Number(req.headers.get("content-length"))>64000)return fail();
  try{
    const raw=await req.text();
    if(raw.length>64000)return fail();
    const {action,ref,response,label,id}=JSON.parse(raw);
    const table=()=>admin.from("mpe_passkeys");
    if(action==="login"){
      return await begin("login",await generateAuthenticationOptions({rpID,userVerification:"required",timeout:90000}));
    }
    if(action==="authenticate"){
      if(!valid(response?.id)||response.response?.userHandle!==encode(userID))return fail();
      const challenge=await consume(ref,"login");
      if(!challenge)return fail();
      const {data:key}=await table().select("*").eq("credential_id",response.id).maybeSingle();
      if(!key)return fail();
      const check=await verifyAuthenticationResponse({response,expectedChallenge:challenge,expectedOrigin,
        expectedRPID:rpID,requireUserVerification:true,
        credential:{id:key.credential_id,publicKey:decode(key.public_key),counter:key.counter}});
      if(!check.verified)return fail();
      const {data:saved}=await table().update({last_used:new Date().toISOString(),counter:check.authenticationInfo.newCounter})
        .eq("id",key.id).eq("counter",key.counter).select("id").maybeSingle();
      if(!saved)return fail();
      const user=(await admin.auth.admin.getUserById(owner)).data.user;
      if(!user?.email_confirmed_at||!user.email||user.id!==owner)return fail();
      // Issue an ordinary Supabase session for this verified owner. No email is sent.
      const link=await admin.auth.admin.generateLink({type:"magiclink",email:user.email});
      if(link.error||link.data.user?.id!==owner||!link.data.properties?.hashed_token)return fail();
      const auth=createClient(url,Deno.env.get("SUPABASE_ANON_KEY"),options);
      const {data,error}=await auth.auth.verifyOtp({token_hash:link.data.properties.hashed_token,type:"email"});
      if(error||!data.session||data.user?.id!==owner)return fail();
      return reply({access_token:data.session.access_token,refresh_token:data.session.refresh_token});
    }
    if(!await authorize(req,action!=="list"))return fail();
    if(action==="remove"){
      if(typeof id!=="string"||!/^[a-f0-9-]{36}$/i.test(id))return fail();
      const {data}=await table().delete().eq("id",id).select("id").maybeSingle();
      return data?reply({ok:true}):fail();
    }
    if(action==="list"){
      const {data,error}=await table().select("id,label,created_at,last_used").order("created_at",{ascending:false});
      return error?fail():reply({keys:data});
    }
    if(action==="register"){
      const {data}=await table().select("credential_id");
      if(!data||data.length>=10)return fail();
      return await begin("register",await generateRegistrationOptions({rpName:"MPE Admin",rpID,userID,
        userName:"MPE Admin",userDisplayName:"Mateusz • MPE Admin",timeout:90000,attestationType:"none",
        excludeCredentials:data.map(row=>({id:row.credential_id})),
        authenticatorSelection:{authenticatorAttachment:"platform",residentKey:"required",userVerification:"required"}}));
    }
    if(action==="save"){
      if(!valid(response?.id)||typeof label!=="string"||!label.trim()||label.length>60)return fail();
      const challenge=await consume(ref,"register");
      if(!challenge)return fail();
      const check=await verifyRegistrationResponse({response,expectedChallenge:challenge,expectedOrigin,
        expectedRPID:rpID,requireUserVerification:true});
      if(!check.verified||!check.registrationInfo)return fail();
      const {credential}=check.registrationInfo;
      const {error}=await table().insert({credential_id:credential.id,public_key:encode(credential.publicKey),
        counter:credential.counter,label:label.trim()});
      return error?fail():reply({ok:true});
    }
    return fail();
  }catch{return fail();}
});
