"use client";
import {createClient} from "@/lib/supabase/client";
import {isAdminOwner} from "./admin-owner";

export const passkeyHost="v0-electrician-website-design-flame.vercel.app";
type Descriptor={id:string;type:"public-key"};
type Creation=Omit<PublicKeyCredentialCreationOptions,"challenge"|"user"|"excludeCredentials">&{
  challenge:string;user:{id:string;name:string;displayName:string};excludeCredentials?:Descriptor[];
};
export type Registration={ref:string;publicKey:Creation};
export type KeyRow={id:string;label:string;created_at:string;last_used:string|null};
export function supported(){
  return window.isSecureContext && location.hostname===passkeyHost && !!window.PublicKeyCredential && !!navigator.credentials;
}
function decode(s:string){
  return Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0));
}
function encode(data:ArrayBuffer){
  return btoa(Array.from(new Uint8Array(data),c=>String.fromCharCode(c)).join("")).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
}
export async function call<T>(action:string,extra:Record<string,unknown>={}):Promise<T>{
  const {data,error}=await createClient().functions.invoke("mpe-passkeys",{body:{action,...extra}});
  if(error||!data||data.error)throw Error("Nie udało się potwierdzić operacji.");
  return data;
}
function base(key:PublicKeyCredential){
  return {id:key.id,rawId:encode(key.rawId),type:key.type,clientExtensionResults:key.getClientExtensionResults()};
}
export async function enroll({publicKey,ref}:Registration,label:string){
  const key=await navigator.credentials.create({publicKey:{
    ...publicKey,challenge:decode(publicKey.challenge),user:{...publicKey.user,id:decode(publicKey.user.id)},
    excludeCredentials:publicKey.excludeCredentials?.map(k=>({...k,id:decode(k.id)}))
  }}) as PublicKeyCredential|null;
  if(!key)throw Error();
  const r=key.response as AuthenticatorAttestationResponse;
  await call("save",{ref,label,response:{...base(key),response:{
    clientDataJSON:encode(r.clientDataJSON),attestationObject:encode(r.attestationObject)
  }}});
}
export async function loginWithKey(){
  const {ref,publicKey}=await call<{ref:string;publicKey:{challenge:string;rpId:string;timeout:number}}>("login");
  const key=await navigator.credentials.get({publicKey:{
    rpId:publicKey.rpId,challenge:decode(publicKey.challenge),timeout:publicKey.timeout,userVerification:"required"
  }}) as PublicKeyCredential|null;
  if(!key)throw Error();
  const r=key.response as AuthenticatorAssertionResponse;
  const session=await call<{access_token:string;refresh_token:string}>("authenticate",{ref,response:{
    ...base(key),response:{clientDataJSON:encode(r.clientDataJSON),authenticatorData:encode(r.authenticatorData),
      signature:encode(r.signature),userHandle:r.userHandle?encode(r.userHandle):undefined}
  }});
  const auth=createClient().auth;
  const {data,error}=await auth.setSession(session);
  if(error||!isAdminOwner(data.user)){
    await auth.signOut({scope:"local"});
    throw Error();
  }
  window.location.replace("/admin"+window.location.search);
}
