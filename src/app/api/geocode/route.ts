import { NextResponse } from "next/server";
import { geocode } from "@/lib/weather";
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q")?.trim();
  if (!q || q.length < 2 || q.length > 80) return NextResponse.json({ error: "Enter a place name" }, { status: 400 });
  try { return NextResponse.json({ results: await geocode(q) }); } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 502 }); }
}
