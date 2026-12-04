import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase-server";
import { forecast, codeLabel } from "@/lib/weather";
const body = z.object({ message: z.string().min(1).max(1000) });
export async function POST(req: Request) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return NextResponse.json({ error: "The AI assistant is not configured yet (GEMINI_API_KEY is missing)." }, { status: 501 });
  const p = body.safeParse(await req.json().catch(() => null)); if (!p.success) return NextResponse.json({ error: "Message required (max 1000 characters)." }, { status: 400 });
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  const { data: ok, error: ce } = await sb.rpc("consume_credit", { p_kind: "ai_message", p_credits: 1 });
  if (ce) return NextResponse.json({ error: "Usage service unavailable. Apply supabase/migration.sql." }, { status: 503 });
  if (!ok) return NextResponse.json({ error: "Credit limit reached. Upgrade in Billing." }, { status: 402 });
  // Ground the model in the user's real saved locations + live forecasts
  const { data: locs } = await sb.from("locations").select("name,lat,lon").limit(8);
  const facts = await Promise.all((locs ?? []).map(async (l) => {
    try { const f = await forecast(l.lat, l.lon); const c = f.current;
      return { location: l.name, now: { tempC: c.temperature_2m, windKmh: c.wind_speed_10m, gustKmh: c.wind_gusts_10m, precipMm: c.precipitation, uv: c.uv_index, sky: codeLabel(c.weather_code) }, next7d: f.daily.time.map((t: string, i: number) => ({ date: t, maxC: f.daily.temperature_2m_max[i], minC: f.daily.temperature_2m_min[i], rainMm: f.daily.precipitation_sum[i], maxWindKmh: f.daily.wind_speed_10m_max[i] })) };
    } catch { return { location: l.name, error: "forecast unavailable" }; }
  }));
  await sb.from("ai_messages").insert({ user_id: user.id, role: "user", content: p.data.message });
  const system = "You are Gale, StormSignal's weather operations assistant. Answer ONLY from the JSON data provided about the user's saved locations. If asked about a place not in the data, say it is not among their saved locations. Be concise, give concrete numbers with units, and flag risks (wind > 50 km/h, rain > 20 mm/day, temps < 0 or > 35 °C, UV > 7). Forecasts are probabilistic; never claim certainty.";
  const prompt = `${system}\n\nDATA:\n${JSON.stringify(facts)}\n\nQUESTION: ${p.data.message}`;
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent`, { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.2, maxOutputTokens: 600 } }) });
    if (!r.ok) return NextResponse.json({ error: "The AI provider returned an error. Try again shortly." }, { status: 502 });
    const j = await r.json(); const text: string = j.candidates?.[0]?.content?.parts?.map((x: any) => x.text).join("") ?? "";
    if (!text) return NextResponse.json({ error: "No answer was generated." }, { status: 502 });
    await sb.from("ai_messages").insert({ user_id: user.id, role: "assistant", content: text });
    return NextResponse.json({ reply: text });
  } catch { return NextResponse.json({ error: "Could not reach the AI provider." }, { status: 502 }); }
}
