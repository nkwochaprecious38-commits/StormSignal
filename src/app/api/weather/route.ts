import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase-server";
import { forecast } from "@/lib/weather";
const q = z.object({ lat: z.coerce.number().min(-90).max(90), lon: z.coerce.number().min(-180).max(180), meter: z.enum(["0", "1"]).optional() });
export async function GET(req: Request) {
  const p = q.safeParse(Object.fromEntries(new URL(req.url).searchParams));
  if (!p.success) return NextResponse.json({ error: "Invalid coordinates" }, { status: 400 });
  if (p.data.meter === "1") {
    const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
    if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });
    const { data: ok, error } = await sb.rpc("consume_credit", { p_kind: "weather_lookup", p_credits: 1 });
    if (error) return NextResponse.json({ error: "Usage service unavailable. Has supabase/migration.sql been applied?" }, { status: 503 });
    if (!ok) return NextResponse.json({ error: "Credit limit reached. Upgrade your plan in Billing." }, { status: 402 });
  }
  try { return NextResponse.json(await forecast(p.data.lat, p.data.lon)); }
  catch (e: any) { return NextResponse.json({ error: e.message }, { status: 502 }); }
}
