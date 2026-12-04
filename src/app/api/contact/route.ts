import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase-server";
const s = z.object({ name: z.string().min(1).max(120), email: z.string().email().max(200), company: z.string().max(200).optional(), message: z.string().min(5).max(4000) });
export async function POST(req: Request) {
  const p = s.safeParse(await req.json().catch(() => null)); if (!p.success) return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
  const sb = await supabaseServer(); const { error } = await sb.from("contact_messages").insert(p.data);
  if (error) return NextResponse.json({ error: "Could not save your message right now." }, { status: 503 });
  return NextResponse.json({ ok: true });
}
