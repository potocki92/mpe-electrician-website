// Retired permanently. Older clients must never trigger paid inference.
export function POST() {
  return new Response("Analiza przez zewnętrzne API jest wyłączona.", {
    status: 410,
    headers: { "Cache-Control": "no-store" },
  });
}
