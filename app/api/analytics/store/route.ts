import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs"; // Node.js runtime na Vercel

// ✅ Utworzenie klienta Supabase
const supabase: SupabaseClient = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

/**
 * Node.js API endpoint do zapisywania eventów analitycznych w Supabase
 * 
 * Endpoint wymaga nagłówka `x-internal-analytics=true` od edge API
 */
export async function POST(req: NextRequest) {
  // 1️⃣ Autoryzacja
  if (req.headers.get("x-internal-analytics") !== "true") {
    console.warn("[Analytics][Supabase] Forbidden request blocked");
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  // 2️⃣ Parsowanie JSON
  let body: Record<string, any>;
  try {
    body = await req.json();
  } catch (err) {
    console.warn("[Analytics][Supabase] Invalid JSON received", err);
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // 3️⃣ Wstawienie eventu do Supabase
  try {
    const { error } = await supabase.from("analytics_events").insert({
      event_type: body.event,
      page: body.page ?? null,
      device: body.device ?? null,
      session_id: body.sessionId,
      country: body.geo?.country ?? "unknown",
      region: body.geo?.region ?? null,
      city: body.geo?.city ?? null,
      created_at: new Date().toISOString(),
    });

    if (error) {
      console.error("[Analytics][Supabase] Database insert failed", error, {
        payload: body,
      });
      return NextResponse.json(
        { error: "Database insert failed" },
        { status: 500 }
      );
    }

    console.info("[Analytics][Supabase] Event saved successfully", {
      payload: body,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[Analytics][Supabase] Insert request threw an error", {
      error: err,
      payload: body,
    });
    return NextResponse.json(
      { error: "Database insert failed" },
      { status: 500 }
    );
  }
}
