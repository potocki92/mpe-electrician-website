import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { isAdminOwner } from "@/lib/auth/admin-owner";

export const runtime = "nodejs";
const headers = { "Cache-Control":"private, no-store", "X-Robots-Tag":"noindex, nofollow" };
const respond = (data:object,status=200) => NextResponse.json(data,{status,headers});
const sender = () => process.env.MPE_REPLY_FROM?.trim();
const configured = () => Boolean(process.env.RESEND_API_KEY && sender() && !sender()!.includes("@resend.dev"));
const schema = z.object({ replyId:z.string().uuid() }).strict();
const emailPattern = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;

export async function GET() {
  const supabase = await createClient();
  const {data:{user},error} = await supabase.auth.getUser();
  if(error || !isAdminOwner(user)) return respond({error:"Brak dostępu."},403);
  return respond({configured:configured()});
}

export async function POST(request:Request) {
  // Same-origin owner action; never accept an arbitrary recipient or HTML from the browser.
  if(request.headers.get("origin") !== new URL(request.url).origin || !request.headers.get("content-type")?.includes("application/json"))
    return respond({error:"Nieprawidłowe żądanie."},403);
  const supabase = await createClient();
  const {data:{user},error:authError}=await supabase.auth.getUser();
  if(authError || !isAdminOwner(user)) return respond({error:"Brak dostępu."},403);
  if(!configured()) return respond({error:"Wysyłka bezpośrednia wymaga skonfigurowanego nadawcy Resend. Skorzystaj z poczty."},503);
  const payload=schema.safeParse(await request.json().catch(()=>null));
  if(!payload.success) return respond({error:"Nieprawidłowe zgłoszenie."},400);
  const {replyId}=payload.data;
  const {data:reply,error:readError}=await supabase.from("lead_replies")
    .select("id,lead_id,subject,body,state").eq("id",replyId).maybeSingle();
  if(readError || !reply || reply.state!=="draft") return respond({error:"Szkic niedostępny lub już wysłany."},409);
  const {data:lead,error:leadError}=await supabase.from("leads").select("id,email").eq("id",reply.lead_id).is("deleted_at",null).maybeSingle();
  if(leadError || !lead || !emailPattern.test(lead.email) || /[\r\n]/.test(reply.subject)) return respond({error:"Nieprawidłowy adres lub zgłoszenie w koszu."},400);
  // Claim the draft once to prevent two concurrent sends.
  const claim=await supabase.from("lead_replies").update({state:"sending"}).eq("id",replyId).eq("state","draft").select("id").maybeSingle();
  if(claim.error || !claim.data) return respond({error:"Wysyłka jest już w toku."},409);
  try {
    const response=await fetch("https://api.resend.com/emails",{
      method:"POST",
      headers:{Authorization:"Bearer "+process.env.RESEND_API_KEY,"Content-Type":"application/json","Idempotency-Key":"mpe-lead-reply/"+replyId},
      body:JSON.stringify({from:sender(),to:[lead.email],subject:reply.subject,text:reply.body, ...(user?.email && emailPattern.test(user.email)?{reply_to:user.email}:{})}),
      signal:AbortSignal.timeout(12000),
    });
    const data=await response.json().catch(()=>null);
    if(!response.ok || typeof data?.id!=="string") {
      const knownFailure=[400,401,403,404,422,429].includes(response.status);
      const nextState=knownFailure?"draft":"unknown";
      await supabase.from("lead_replies").update({state:nextState}).eq("id",replyId).eq("state","sending");
      return respond({error:knownFailure?"Dostawca poczty odrzucił wysyłkę. Sprawdź nadawcę lub użyj poczty.":"Nie można potwierdzić wysyłki. Sprawdź Resend przed ponowieniem."},knownFailure?502:503);
    }
    const saved=await supabase.from("lead_replies").update({state:"sent_provider",sent_at:new Date().toISOString(),provider_id:data.id})
      .eq("id",replyId).eq("state","sending").select("id").maybeSingle();
    if(saved.error || !saved.data) return respond({error:"Dostawca przyjął wiadomość, ale nie udało się potwierdzić historii. Nie wysyłaj jej ponownie."},500);
    const update=await supabase.from("leads").update({status:"contacted"}).eq("id",lead.id).eq("status","new").is("deleted_at",null);
    return respond({success:true,statusUpdated:!update.error});
  } catch {
    // Network failure may mean the provider accepted the request. Do not retry blindly.
    await supabase.from("lead_replies").update({state:"unknown"}).eq("id",replyId).eq("state","sending");
    return respond({error:"Nie można potwierdzić wysyłki. Sprawdź historię Resend przed ponowieniem."},503);
  }
}
