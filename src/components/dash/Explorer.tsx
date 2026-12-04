"use client";
import { useState } from "react";
import { Panel, dfield } from "./ui";
export function Explorer() {
  const [lat, setLat] = useState("42.36"); const [lon, setLon] = useState("-71.06"); const [out, setOut] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function run(e: React.FormEvent) { e.preventDefault(); setErr(""); setBusy(true); try { const r = await fetch(`/api/weather?lat=${lat}&lon=${lon}&meter=1`); const j = await r.json(); if (!r.ok) throw new Error(j.error); setOut(JSON.stringify(j, null, 2)); } catch (e: any) { setErr(e.message); setOut(""); } finally { setBusy(false); } }
  return (<div className="grid gap-6 lg:grid-cols-[320px_1fr]"><Panel><form onSubmit={run} className="grid gap-3">
    <label className="grid gap-1 text-sm">Latitude<input className={dfield} value={lat} onChange={(e) => setLat(e.target.value)} /></label>
    <label className="grid gap-1 text-sm">Longitude<input className={dfield} value={lon} onChange={(e) => setLon(e.target.value)} /></label>
    <code className="rounded bg-black/40 p-2 text-xs text-[#9fe3ff]">GET /api/weather?lat={lat}&amp;lon={lon}</code>
    <button disabled={busy} className="btn btn-blue">{busy ? "Running…" : "Send request"}</button>{err && <p role="alert" className="text-sm text-red-300">{err}</p>}</form></Panel>
    <Panel><pre className="max-h-[560px] overflow-auto text-xs leading-5 text-[#9fe3ff]">{out || "Response will appear here."}</pre></Panel></div>);
}
