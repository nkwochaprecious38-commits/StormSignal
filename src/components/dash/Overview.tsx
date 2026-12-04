"use client";
import { useEffect, useState } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from "recharts";
import { Panel } from "./ui";
import { codeLabel } from "@/lib/weather";
type L = { id: string; name: string; lat: number; lon: number };
export function Overview({ locations }: { locations: L[] }) {
  const [sel, setSel] = useState(locations[0].id); const [d, setD] = useState<any>(null); const [err, setErr] = useState(""); const [loading, setLoading] = useState(true);
  const loc = locations.find((l) => l.id === sel)!;
  useEffect(() => { setLoading(true); setErr(""); fetch(`/api/weather?lat=${loc.lat}&lon=${loc.lon}&meter=1`).then(async (r) => { const j = await r.json(); if (!r.ok) throw new Error(j.error); setD(j); }).catch((e) => { setErr(e.message); setD(null); }).finally(() => setLoading(false)); }, [loc.lat, loc.lon]);
  const hourly = d?.hourly?.time?.slice(0, 48).map((t: string, i: number) => ({ t: t.slice(5, 13).replace("T", " "), temp: d.hourly.temperature_2m[i], rain: d.hourly.precipitation[i] })) ?? [];
  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-sans text-xl normal-case">Live conditions</h2>
        <select aria-label="Location" value={sel} onChange={(e) => setSel(e.target.value)} className="rounded-lg border border-white/20 bg-[#111118] px-3 py-2 text-sm">{locations.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}</select></div>
      {loading && <p className="mt-6 text-white/60" role="status">Loading forecast…</p>}
      {err && <p className="mt-6 rounded-lg bg-red-500/10 p-3 text-sm text-red-300" role="alert">{err}</p>}
      {d && <>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-5">{[["Temp", `${d.current.temperature_2m}°C`], ["Sky", codeLabel(d.current.weather_code)], ["Wind", `${d.current.wind_speed_10m} km/h`], ["Gusts", `${d.current.wind_gusts_10m} km/h`], ["UV", d.current.uv_index]].map(([a, b]) => <div key={String(a)}><p className="text-xs uppercase tracking-widest text-white/50">{a}</p><p className="mt-1 text-2xl font-bold">{b}</p></div>)}</div>
        <div className="mt-8 h-64"><ResponsiveContainer><AreaChart data={hourly}><defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a4aff" stopOpacity=".6" /><stop offset="1" stopColor="#4a4aff" stopOpacity="0" /></linearGradient></defs><XAxis dataKey="t" tick={{ fill: "#9aa", fontSize: 11 }} interval={5} /><YAxis tick={{ fill: "#9aa", fontSize: 11 }} unit="°" width={40} /><Tooltip contentStyle={{ background: "#111118", border: "1px solid #333" }} /><Area type="monotone" dataKey="temp" stroke="#7b7bff" fill="url(#a)" name="°C" /></AreaChart></ResponsiveContainer></div>
        <div className="mt-6 grid gap-2 md:grid-cols-7">{d.daily.time.map((t: string, i: number) => <div key={t} className="rounded-lg bg-white/5 p-3 text-center text-sm"><p className="text-white/60">{new Date(t).toLocaleDateString("en", { weekday: "short" })}</p><p className="font-bold">{Math.round(d.daily.temperature_2m_max[i])}° / {Math.round(d.daily.temperature_2m_min[i])}°</p><p className="text-xs text-white/50">{d.daily.precipitation_sum[i]} mm</p></div>)}</div></>}
    </Panel>
  );
}
