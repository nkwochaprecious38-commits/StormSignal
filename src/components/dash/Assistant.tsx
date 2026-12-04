"use client";
import { useState } from "react";
import { Panel, dfield } from "./ui";
type M = { role: "user" | "assistant"; content: string };
export function Assistant({ initial, configured }: { initial: M[]; configured: boolean }) {
  const [msgs, setMsgs] = useState<M[]>(initial); const [text, setText] = useState(""); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  async function send(e: React.FormEvent) {
    e.preventDefault(); const m = text.trim(); if (!m) return; setErr(""); setBusy(true); setMsgs((x) => [...x, { role: "user", content: m }]); setText("");
    try { const r = await fetch("/api/assistant", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: m }) }); const j = await r.json(); if (!r.ok) throw new Error(j.error); setMsgs((x) => [...x, { role: "assistant", content: j.reply }]); }
    catch (e: any) { setErr(e.message); } finally { setBusy(false); }
  }
  return (<Panel className="flex h-[70vh] flex-col">
    {!configured && <p className="mb-3 rounded-lg bg-amber-400/10 p-3 text-sm text-amber-200">The assistant needs a Gemini API key (<code>GEMINI_API_KEY</code>) on the server. Until it is set, messages will be refused.</p>}
    <div className="flex-1 space-y-3 overflow-y-auto pr-1" aria-live="polite">{!msgs.length && <p className="text-white/50">Try: “Should I delay outdoor work at any of my sites this week?”</p>}
      {msgs.map((m, i) => <div key={i} className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed ${m.role === "user" ? "ml-auto bg-[#0100ff]" : "bg-white/10"}`}>{m.content}</div>)}
      {busy && <p className="text-sm text-white/50">Gale is thinking…</p>}</div>
    {err && <p role="alert" className="mt-2 text-sm text-red-300">{err}</p>}
    <form onSubmit={send} className="mt-3 flex gap-2"><input className={dfield} value={text} maxLength={1000} onChange={(e) => setText(e.target.value)} placeholder="Ask Gale…" aria-label="Message" /><button disabled={busy} className="btn btn-blue !py-2">Send</button></form></Panel>);
}
