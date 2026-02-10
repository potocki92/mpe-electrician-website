import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs"; // ❗ WAŻNE

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
);

export async function POST(req: NextRequest) {
  if (req.headers.get("x-internal-analytics") !== "true") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { error } = await supabase.from("analytics_events").insert({
    event_type: body.event,
    page: body.page ?? null,
    device: body.device ?? null,
    session_id: body.sessionId,
    country: body.geo?.country ?? "unknown",
    region: body.geo?.region ?? null,
  });

  if (error) {
    console.error("SUPABASE ERROR", error);
    return NextResponse.json(
      { error: "Database insert failed" },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
