import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase-server";
const s = z.object({ plan: z.enum(["starter", "pro", "business"]), reference: z.string().trim().min(4).max(120) });
export async function POST(req: Request) {
  const p = s.safeParse(await req.json().catch(() => null)); if (!p.success) return NextResponse.json({ error: "Enter the payment reference from your receipt." }, { status: 400 });
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser(); if (!user) return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  const { error } = await sb.from("payment_claims").insert({ user_id: user.id, plan: p.data.plan, reference: p.data.reference, status: "pending" });
  if (error) return NextResponse.json({ error: "Could not record your claim." }, { status: 503 });
  return NextResponse.json({ ok: true });
}
