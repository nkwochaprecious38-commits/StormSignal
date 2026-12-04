"use client";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase-browser";
import { Panel, dfield } from "./ui";
export function SettingsForm({ email, name, company }: { email: string; name: string; company: string }) {
  const [n, setN] = useState(name); const [c, setC] = useState(company); const [pw, setPw] = useState(""); const [msg, setMsg] = useState(""); const [err, setErr] = useState("");
  async function save(e: React.FormEvent) { e.preventDefault(); setErr(""); setMsg(""); const { error } = await supabaseBrowser().rpc("update_my_profile", { p_name: n, p_company: c }); error ? setErr(error.message) : setMsg("Profile saved."); }
  async function pass(e: React.FormEvent) { e.preventDefault(); setErr(""); setMsg(""); if (pw.length < 8) return setErr("Password must be at least 8 characters."); const { error } = await supabaseBrowser().auth.updateUser({ password: pw }); if (error) return setErr(error.message); setPw(""); setMsg("Password updated."); }
  return <div className="grid max-w-[560px] gap-6"><Panel><form onSubmit={save} className="grid gap-3"><label className="grid gap-1 text-sm">Email<input className={dfield} value={email} disabled /></label><label className="grid gap-1 text-sm">Full name<input className={dfield} value={n} onChange={(e) => setN(e.target.value)} /></label><label className="grid gap-1 text-sm">Company<input className={dfield} value={c} onChange={(e) => setC(e.target.value)} /></label><button className="btn btn-blue">Save profile</button></form></Panel>
    <Panel><form onSubmit={pass} className="grid gap-3"><label className="grid gap-1 text-sm">New password<input type="password" autoComplete="new-password" className={dfield} value={pw} onChange={(e) => setPw(e.target.value)} /></label><button className="btn btn-ghost">Change password</button></form></Panel>
    {err && <p role="alert" className="text-sm text-red-300">{err}</p>}{msg && <p role="status" className="text-sm text-emerald-300">{msg}</p>}</div>;
}
