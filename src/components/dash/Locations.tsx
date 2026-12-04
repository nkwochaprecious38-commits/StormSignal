"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, Search } from "lucide-react";
import { supabaseBrowser } from "@/lib/supabase-browser";
import { Panel, dfield } from "./ui";
type L = { id: string; name: string; lat: number; lon: number };
export function Locations({ initial, limit }: { initial: L[]; limit: number }) {
  const router = useRouter(); const [list, setList] = useState(initial); const [q, setQ] = useState(""); const [res, setRes] = useState<{ name: string; lat: number; lon: number }[]>([]); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function search(e: React.FormEvent) { e.preventDefault(); setErr(""); setBusy(true); try { const r = await fetch(`/api/geocode?q=${encodeURIComponent(q)}`); const j = await r.json(); if (!r.ok) throw new Error(j.error); setRes(j.results); if (!j.results.length) setErr("No places found."); } catch (e: any) { setErr(e.message); } finally { setBusy(false); } }
  async function add(p: { name: string; lat: number; lon: number }) {
    setErr(""); if (list.length >= limit) return setErr("Location limit reached for your plan. Upgrade in Billing.");
    const sb = supabaseBrowser(); const { data: { user } } = await sb.auth.getUser();
    const { data, error } = await sb.from("locations").insert({ user_id: user!.id, ...p }).select().single();
    if (error) return setErr(error.message); setList([data, ...list]); setRes([]); setQ(""); router.refresh();
  }
  async function del(id: string) { const { error } = await supabaseBrowser().from("locations").delete().eq("id", id); if (error) return setErr(error.message); setList(list.filter((x) => x.id !== id)); router.refresh(); }
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
      <Panel><h2 className="font-sans text-lg normal-case">Add a location</h2>
        <form onSubmit={search} className="mt-4 flex gap-2"><input className={dfield} placeholder="City or place name" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search places" /><button disabled={busy} className="btn btn-blue !px-4 !py-2"><Search size={16} /></button></form>
        {err && <p role="alert" className="mt-3 text-sm text-red-300">{err}</p>}
        <ul className="mt-4 grid gap-2">{res.map((r) => <li key={r.name + r.lat}><button onClick={() => add(r)} className="w-full rounded-lg bg-white/5 p-3 text-left text-sm hover:bg-white/10">{r.name}<span className="block text-xs text-white/50">{r.lat.toFixed(2)}, {r.lon.toFixed(2)} — click to add</span></button></li>)}</ul></Panel>
      <Panel><h2 className="font-sans text-lg normal-case">Saved ({list.length}/{limit})</h2>
        {!list.length ? <p className="mt-4 text-white/60">Nothing saved yet.</p> : <ul className="mt-4 divide-y divide-white/10">{list.map((l) => <li key={l.id} className="flex items-center justify-between py-3"><span><b>{l.name}</b><span className="block text-xs text-white/50">{l.lat.toFixed(3)}, {l.lon.toFixed(3)}</span></span><button aria-label={`Delete ${l.name}`} onClick={() => del(l.id)} className="text-white/50 hover:text-red-400"><Trash2 size={18} /></button></li>)}</ul>}</Panel>
    </div>
  );
}
