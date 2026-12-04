"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Panel, dfield } from "./ui";
export function ClaimForm({ defaultPlan }: { defaultPlan?: string }) {
  const r = useRouter(); const [plan, setPlan] = useState(["starter", "pro", "business"].includes(defaultPlan ?? "") ? defaultPlan! : "starter"); const [ref, setRef] = useState(""); const [msg, setMsg] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function go(e: React.FormEvent) { e.preventDefault(); setErr(""); setMsg(""); setBusy(true); const res = await fetch("/api/claims", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ plan, reference: ref }) }); const j = await res.json().catch(() => ({})); setBusy(false); if (!res.ok) return setErr(j.error ?? "Failed"); setMsg("Submitted. We will activate your plan once the payment is confirmed."); setRef(""); r.refresh(); }
  return <Panel><form onSubmit={go} className="grid gap-3 md:grid-cols-[180px_1fr_auto]"><select className={dfield} value={plan} onChange={(e) => setPlan(e.target.value)} aria-label="Plan"><option value="starter">Starter</option><option value="pro">Pro</option><option value="business">Business</option></select><input className={dfield} placeholder="Payment reference / order ID" value={ref} onChange={(e) => setRef(e.target.value)} aria-label="Payment reference" /><button disabled={busy} className="btn btn-blue !py-2">Submit</button></form>{err && <p role="alert" className="mt-3 text-sm text-red-300">{err}</p>}{msg && <p role="status" className="mt-3 text-sm text-emerald-300">{msg}</p>}</Panel>;
}
