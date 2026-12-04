import { NextResponse } from "next/server";
import { timingSafeEqual } from "crypto";
import { adminClient } from "@/lib/admin";
// Trusted activation path: authenticated by a shared secret (header x-webhook-secret).
// Body: { email, plan }  — only call this from a server you control or a verified payment provider relay.
export async function POST(req: Request) {
  const secret = process.env.SELAR_WEBHOOK_SECRET; const admin = adminClient();
  if (!secret || !admin) return NextResponse.json({ error: "Webhook not configured" }, { status: 501 });
  const got = req.headers.get("x-webhook-secret") ?? "";
  if (got.length !== secret.length || !timingSafeEqual(Buffer.from(got), Buffer.from(secret))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const b = await req.json().catch(() => null);
  if (!b?.email || !["starter", "pro", "business"].includes(b.plan)) return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  const { data, error } = await admin.from("ss_profiles").update({ plan: b.plan, credits_used: 0 }).eq("email", String(b.email).toLowerCase()).select("id");
  if (error) return NextResponse.json({ error: "Update failed" }, { status: 500 });
  if (!data?.length) return NextResponse.json({ error: "No such user" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
