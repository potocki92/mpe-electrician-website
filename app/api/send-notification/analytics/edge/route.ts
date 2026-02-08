import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";

export async function POST(req: NextRequest) {
  const body = await req.json();

  const geo = {
    country: req.headers.get("x-vercel-ip-country") ?? "unknown",
    region: req.headers.get("x-vercel-ip-country-region") ?? null,
    city: req.headers.get("x-vercel-ip-city") ?? null,
  }
  // forward do Node API
  await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/analytics/store`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-internal-analytics": "true",
    },
    body: JSON.stringify({
      ...body,
      geo,
    }),
  });

  return NextResponse.json({ ok: true });
}