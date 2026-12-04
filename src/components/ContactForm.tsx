"use client";
import { useState } from "react";
export function ContactForm() {
  const [s, setS] = useState<"idle" | "busy" | "ok" | "err">("idle"); const [e, setE] = useState("");
  async function go(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault(); setS("busy"); const f = Object.fromEntries(new FormData(ev.currentTarget));
    const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
    const j = await r.json().catch(() => ({})); if (r.ok) setS("ok"); else { setE(j.error ?? "Could not send"); setS("err"); }
  }
  if (s === "ok") return <div className="card-dark p-10"><h2 className="text-3xl">Thank you</h2><p className="mt-3 text-white/70">Your message was received.</p></div>;
  return (
    <form onSubmit={go} className="grid gap-4 rounded-3xl bg-white p-8 text-[#17152e]">
      <label className="grid gap-1 text-sm font-semibold">Name<input name="name" required className="field" /></label>
      <label className="grid gap-1 text-sm font-semibold">Work email<input name="email" type="email" required className="field" /></label>
      <label className="grid gap-1 text-sm font-semibold">Company<input name="company" className="field" /></label>
      <label className="grid gap-1 text-sm font-semibold">How can we help?<textarea name="message" required rows={5} className="field" /></label>
      {s === "err" && <p role="alert" className="text-sm text-red-700">{e}</p>}
      <button disabled={s === "busy"} className="btn btn-blue disabled:opacity-60">{s === "busy" ? "Sending…" : "Send message"}</button>
    </form>
  );
}
