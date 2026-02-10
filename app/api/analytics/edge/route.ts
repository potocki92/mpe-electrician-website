import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";

export async function POST(req: NextRequest) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const geo = {
    country: req.headers.get("x-vercel-ip-country") ?? "unknown",
    region: req.headers.get("x-vercel-ip-country-region"),
    city: req.headers.get("x-vercel-ip-city"),
  };

  const url = new URL("/api/analytics/store", req.url);

  const res = await fetch(url, {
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

  if (!res.ok) {
    const text = await res.text();
    console.error("STORE FAILED", res.status, text);

    return NextResponse.json(
      { error: "Store analytics failed" },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
