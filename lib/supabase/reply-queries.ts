import { createClient } from "./client";

export type ReplyState = "draft" | "sending" | "sent_provider" | "sent_manual" | "unknown";
export interface LeadReply {
  id: string;
  lead_id: string;
  subject: string;
  body: string;
  state: ReplyState;
  created_at: string;
  sent_at: string | null;
}

export async function listLeadReplies(leadId: string): Promise<LeadReply[]> {
  const { data,error } = await createClient().from("lead_replies")
    .select("id,lead_id,subject,body,state,created_at,sent_at")
    .eq("lead_id",leadId).order("created_at",{ascending:false});
  if (error) throw error;
  return (data ?? []) as LeadReply[];
}
export async function saveLeadDraft(leadId: string, subject: string, body: string, id?: string): Promise<LeadReply> {
  const client = createClient();
  const values = { subject:subject.trim(),body:body.trim() };
  const mutation = id
    ? client.from("lead_replies").update(values).eq("id",id).eq("lead_id",leadId).eq("state","draft")
    : client.from("lead_replies").insert({...values,lead_id:leadId,state:"draft"});
  const { data,error } = await mutation.select("id,lead_id,subject,body,state,created_at,sent_at").single();
  if (error) throw error;
  return data as LeadReply;
}
export async function removeLeadDraft(leadId:string,id:string) {
  const {error}=await createClient().from("lead_replies").delete().eq("lead_id",leadId).eq("id",id).eq("state","draft").select("id").single();
  if(error) throw error;
}
export async function markReplyManuallySent(leadId:string,id:string) {
  const supabase=createClient();
  const {error}=await supabase.from("lead_replies").update({state:"sent_manual",sent_at:new Date().toISOString()})
    .eq("id",id).eq("lead_id",leadId).in("state",["draft","unknown"]).select("id").single();
  if(error) throw error;
  // Do not change completed/archived statuses or imply a job has been accepted.
  const status=await supabase.from("leads").update({status:"contacted"}).eq("id",leadId).eq("status","new").is("deleted_at",null);
  return {statusUpdated:!status.error};
}
