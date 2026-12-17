// Optional: identifies exercise equipment from a photo using the Anthropic API.
// Deploy:  supabase functions deploy identify-tool
// Secret:  supabase secrets set ANTHROPIC_API_KEY=sk-ant-...   (this key is billed per use; never put it in the app)
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
const TOOLS = ["dumbbell","kettlebell","barbell","band","pullup","medball","rope","mat","bench","roller","trx","abwheel","swissball","household"];
const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const { image } = await req.json();
    if (!image || typeof image !== "string" || image.length > 1_500_000) return json({ error: "bad image" }, 400);
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": Deno.env.get("ANTHROPIC_API_KEY")!, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({
        model: "claude-haiku-5-5",
        max_tokens: 100,
        messages: [{ role: "user", content: [
          { type: "image", source: { type: "base64", media_type: "image/jpeg", data: image } },
          { type: "text", text: `Which piece of exercise equipment is in this photo? Choose exactly one key from: ${TOOLS.join(", ")}. Use "household" for improvised items (backpack, bottles, towel, chair) and "mat" for bodyweight or floor mats. If none fits, use "unknown". Reply with JSON only: {"tool":"key","confidence":0.0-1.0}` },
        ] }],
      }),
    });
    const j = await r.json();
    const m = String(j?.content?.[0]?.text ?? "").match(/\{[\s\S]*\}/);
    const o = m ? JSON.parse(m[0]) : { tool: "unknown", confidence: 0 };
    if (!TOOLS.includes(o.tool)) o.tool = "unknown";
    return json({ tool: o.tool, confidence: Number(o.confidence) || 0 });
  } catch (_e) {
    return json({ error: "failed" }, 500);
  }
});
