import {createAdminClient} from "@/lib/supabase/admin";
import {uuid,bucket,objectKey} from "@/lib/portfolio";

export const dynamic="force-dynamic";
export async function GET(_:Request,{params}:{params:Promise<{project:string;photo:string}>}){
  const {project,photo}=await params;
  const missing=()=>new Response(null,{status:404,headers:{"Cache-Control":"no-store"}});
  if(!uuid(project)||!uuid(photo))return missing();
  const db=createAdminClient();
  const {data:entry}=await db.from("mpe_portfolio").select("photos").eq("id",project).eq("published",true).maybeSingle();
  if(!entry?.photos.includes(photo))return missing();
  const {data,error}=await db.storage.from(bucket).download(objectKey(project,photo));
  if(error||!data)return missing();
  return new Response(data,{headers:{"Content-Type":"image/jpeg","Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"}});
}
