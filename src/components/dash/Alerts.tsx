"use client";
import { useState } from "react";
import { Trash2, Play } from "lucide-react";
import { supabaseBrowser } from "@/lib/supabase-browser";
import { Panel, dfield } from "./ui";
import { UNITS, type Metric } from "@/lib/weather";
type L = { id: string; name: string; lat: number; lon: number };
type R = { id: string; location_id: string; metric: Metric; operator: ">" | "<"; threshold: number; active: boolean };
export function Alerts({ locations, initial }: { locations: L[]; initial: R[] }) {
  const [rules, setRules] = useState(initial); const [err, setErr] = useState(""); const [results, setResults] = useState<Record<string, any>>({}); const [running, setRunning] = useState(false);
  const [f, setF] = useState({ location_id: locations[0]?.id ?? "", metric: "wind_speed" as Metric, operator: ">" as const, threshold: "50" });
  const name = (id: string) => locations.find((l) => l.id === id)?.name ?? "—";
  async function add(e: React.FormEvent) {
    e.preventDefault(); setErr(""); const th = Number(f.threshold); if (!f.location_id) return setErr("Add a location first."); if (!Number.isFinite(th)) return setErr("Threshold must be a number.");
    const sb = supabaseBrowser(); const { data: { user } } = await sb.auth.getUser();
    const { data, error } = await sb.from("alert_rules").insert({ user_id: user!.id, location_id: f.location_id, metric: f.metric, operator: f.operator, threshold: th }).select().single();
    if (error) return setErr(error.message); setRules([data, ...rules]);
  }
  async function del(id: string) { const { error } = await supabaseBrowser().from("alert_rules").delete().eq("id", id); if (error) return setErr(error.message); setRules(rules.filter((r) => r.id !== id)); }
  async function toggle(r: R) { const { error } = await supabaseBrowser().from("alert_rules").update({ active: !r.active }).eq("id", r.id); if (error) return setErr(error.message); setRules(rules.map((x) => (x.id === r.id ? { ...x, active: !r.active } : x))); }
  async function evaluate() {
    setRunning(true); setErr(""); const out: Record<string, any> = {};
    try {
      const byLoc = [...new Set(rules.filter((r) => r.active).map((r) => r.location_id))];
      for (const id of byLoc) {
        const l = locations.find((x) => x.id === id); if (!l) continue;
        const r = await fetch(`/api/weather?lat=${l.lat}&lon=${l.lon}&meter=1`); const j = await r.json(); if (!r.ok) throw new Error(j.error);
        const { evaluateRule } = await import("@/lib/weather");
        rules.filter((x) => x.active && x.location_id === id).forEach((x) => (out[x.id] = evaluateRule(j, x.metric, x.operator, x.threshold)));
      }
      setResults(out);
    } catch (e: any) { setErr(e.message); } finally { setRunning(false); }
  }
  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <Panel><h2 className="font-sans text-lg normal-case">New rule</h2>
        <form onSubmit={add} className="mt-4 grid gap-3">
          <select className={dfield} value={f.location_id} onChange={(e) => setF({ ...f, location_id: e.target.value })} aria-label="Location">{locations.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}</select>
          <select className={dfield} value={f.metric} onChange={(e) => setF({ ...f, metric: e.target.value as Metric })} aria-label="Metric">{(Object.keys(UNITS) as Metric[]).map((m) => <option key={m} value={m}>{m.replace("_", " ")}</option>)}</select>
          <div className="grid grid-cols-[90px_1fr] gap-2"><select className={dfield} value={f.operator} onChange={(e) => setF({ ...f, operator: e.target.value as ">" })} aria-label="Operator"><option value=">">above</option><option value="<">below</option></select><input className={dfield} inputMode="decimal" value={f.threshold} onChange={(e) => setF({ ...f, threshold: e.target.value })} aria-label="Threshold" /></div>
          <button className="btn btn-blue">Save rule</button>{err && <p role="alert" className="text-sm text-red-300">{err}</p>}</form></Panel>
      <Panel><div className="flex items-center justify-between"><h2 className="font-sans text-lg normal-case">Rules ({rules.length})</h2><button onClick={evaluate} disabled={running || !rules.length} className="btn btn-ghost !px-4 !py-2 disabled:opacity-50"><Play size={15} />{running ? "Evaluating…" : "Evaluate now"}</button></div>
        {!rules.length ? <p className="mt-4 text-white/60">No rules yet.</p> : <ul className="mt-4 divide-y divide-white/10">{rules.map((r) => { const res = results[r.id]; return (
          <li key={r.id} className="flex items-start justify-between gap-3 py-4"><div><p className="font-semibold">{name(r.location_id)}: {r.metric.replace("_", " ")} {r.operator} {r.threshold}{UNITS[r.metric]}</p>
            {res && <p className={`mt-1 text-sm ${res.triggered ? "text-amber-300" : "text-emerald-300"}`}>{res.triggered ? `Triggered at ${res.at} (${res.value}${UNITS[r.metric]})` : `Not triggered in 48h (peak ${res.peak}${UNITS[r.metric]})`}</p>}</div>
            <div className="flex items-center gap-3"><button onClick={() => toggle(r)} className={`rounded-full px-3 py-1 text-xs font-bold ${r.active ? "bg-emerald-500/20 text-emerald-300" : "bg-white/10 text-white/50"}`}>{r.active ? "Active" : "Paused"}</button><button aria-label="Delete rule" onClick={() => del(r.id)} className="text-white/50 hover:text-red-400"><Trash2 size={17} /></button></div></li>); })}</ul>}</Panel>
    </div>
  );
}
