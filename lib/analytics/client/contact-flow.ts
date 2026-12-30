"use client";
import { hasAnalyticsConsent } from "./consent.client";
import { trackEvent } from "./event.client";
import { getSessionId } from "./session.client";

const key="mpeContactFlow";
type Attempt={id:string;session:string;stage:number;last:number};
let memory:Attempt|null=null;
function remember(value:Attempt|null){
  memory=value;
  try {
    if(value) sessionStorage.setItem(key,JSON.stringify(value));
    else sessionStorage.removeItem(key);
  } catch { /* In-memory fallback for restricted storage. */ }
}

// Only interaction and step numbers enter this function. Never pass form values.
export function contactProgress(step:number|"done"){
  try {
    if(!hasAnalyticsConsent()){memory=null;return;}
    const now=Date.now();
    const session=getSessionId();
    let flow=memory;
    try {flow=JSON.parse(sessionStorage.getItem(key) || "null");} catch { /* memory */ }
    if(!flow || flow.session!==session || now-flow.last>=1800000){
      if(step==="done") return;
      const id=crypto.randomUUID();
      if(!trackEvent({event:"form_started",flowId:id})) return;
      flow={id,session,stage:0,last:now};
      remember(flow);
    }
    if(step==="done"){
      trackEvent({event:"form_completed",flowId:flow.id});
      remember(null);
      return;
    }
    if(step<=flow.stage && now-flow.last<60000) return;
    const stage=Math.max(flow.stage,step);
    const event=stage===2?"form_contact":stage===1?"form_details":"form_started";
    if(trackEvent({event,flowId:flow.id})) remember({...flow,stage,last:now});
  } catch { /* Analytics must never interrupt a submission. */ }
}
