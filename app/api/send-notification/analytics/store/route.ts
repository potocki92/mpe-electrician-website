import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: NextRequest) {
  // prosta ochrona
  if (req.headers.get("x-internal-analytics") !== "true") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();

  await supabase.from("analytics_events").insert({
    event_type: body.event,
    page: body.page,
    device: body.device,
    session_id: body.sessionId,
    country: body.geo?.country ?? "unknown",
    region: body.geo?.region,
    city: body.geo?.city,
  });

  return NextResponse.json({ ok: true });
}
m