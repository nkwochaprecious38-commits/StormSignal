import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase-server";
import { forecast } from "@/lib/weather";
const q = z.object({ lat: z.coerce.number().min(-90).max(90), lon: z.coerce.number().min(-180).max(180), meter: z.enum(["0", "1"]).optional() });
export async function GET(req: Request) {
  const p = q.safeParse(Object.fromEntries(new URL(req.url).searchParams));
  if (!p.success) return NextResponse.json({ error: "Invalid coordinates" }, { status: 400 });
  let sbm: Awaited<ReturnType<typeof supabaseServer>> | null = null;
  if (p.data.meter === "1") {
    sbm = await supabaseServer(); const { data: { user } } = await sbm.auth.getUser();
    if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  }
  try {
    const data = await forecast(p.data.lat, p.data.lon); // only charge a credit once data was actually fetched
    if (sbm) {
      const { data: ok, error } = await sbm.rpc("consume_credit", { p_kind: "weather_lookup", p_credits: 1 });
      if (error) return NextResponse.json({ error: "Usage service unavailable. Has the Supabase migration been applied?" }, { status: 503 });
      if (!ok) return NextResponse.json({ error: "Credit limit reached. Upgrade your plan in Billing." }, { status: 402 });
    }
    return NextResponse.json(data);
  } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 502 }); }
}
