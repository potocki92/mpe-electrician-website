import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: NextRequest) {
  const body = await req.json();

//  const country = req.geo?.country ?? "unknown";

  await supabase.from("analytics_events").insert({
    event_type: body.event,
    page: body.page,
    device: body.device,
    session_id: body.sessionId,
 //   country,
  });

  return NextResponse.json({ ok: true });
}