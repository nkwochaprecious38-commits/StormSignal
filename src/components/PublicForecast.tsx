"use client";
import { useState } from "react";
import { codeLabel } from "@/lib/weather";
export function PublicForecast() {
  const [q, setQ] = useState(""); const [d, setD] = useState<any>(null); const [name, setName] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function go(e: React.FormEvent) { e.preventDefault(); setErr(""); setBusy(true); try {
    const g = await fetch(`/api/geocode?q=${encodeURIComponent(q)}`); const gj = await g.json(); if (!g.ok) throw new Error(gj.error); const p = gj.results[0]; if (!p) throw new Error("No place found.");
    const w = await fetch(`/api/weather?lat=${p.lat}&lon=${p.lon}`); const wj = await w.json(); if (!w.ok) throw new Error(wj.error); setName(p.name); setD(wj);
  } catch (e: any) { setErr(e.message); setD(null); } finally { setBusy(false); } }
  return (<div className="mt-10"><form onSubmit={go} className="flex max-w-[560px] gap-2"><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a city" aria-label="City" className="field flex-1" /><button disabled={busy} className="btn btn-blue">{busy ? "…" : "Search"}</button></form>
    {err && <p role="alert" className="mt-4 text-red-300">{err}</p>}
    {d && <div className="reveal mt-10"><h2 className="text-3xl">{name}</h2><p className="mt-2 font-display text-7xl font-bold">{Math.round(d.current.temperature_2m)}°C <span className="text-2xl font-normal normal-case text-white/70">{codeLabel(d.current.weather_code)}</span></p>
      <p className="mt-2 text-white/70">Wind {d.current.wind_speed_10m} km/h · Humidity {d.current.relative_humidity_2m}% · UV {d.current.uv_index}</p>
      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-7">{d.daily.time.map((t: string, i: number) => <div key={t} className="card-dark p-4 text-center"><p className="text-sm text-white/60">{new Date(t).toLocaleDateString("en", { weekday: "short" })}</p><p className="mt-1 font-bold">{Math.round(d.daily.temperature_2m_max[i])}° / {Math.round(d.daily.temperature_2m_min[i])}°</p><p className="text-xs text-white/50">{d.daily.precipitation_sum[i]} mm</p></div>)}</div></div>}</div>);
}
