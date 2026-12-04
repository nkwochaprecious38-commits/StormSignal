"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase-browser";
import { Logo } from "./Logo";

export function AuthForm({ mode }: { mode: "login" | "signup" | "forgot" | "reset" }) {
  const router = useRouter(); const sp = useSearchParams();
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [name, setName] = useState(""); const [company, setCompany] = useState("");
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [msg, setMsg] = useState("");
  const titles = { login: "Welcome back", signup: "Create your account", forgot: "Reset your password", reset: "Choose a new password" };
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setMsg(""); setBusy(true);
    const sb = supabaseBrowser();
    try {
      if (mode === "signup") {
        if (password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: name, company }, emailRedirectTo: `${location.origin}/auth/callback` } });
        if (error) throw error;
        if (data.session) { router.push("/dashboard"); router.refresh(); }
        else setMsg("Account created. Check your email to confirm your address, then log in.");
      } else if (mode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push(sp.get("next") || "/dashboard"); router.refresh();
      } else if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/auth/callback?next=/reset-password` });
        if (error) throw error; setMsg("If that email has an account, a reset link is on its way.");
      } else {
        if (password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { error } = await sb.auth.updateUser({ password });
        if (error) throw error; setMsg("Password updated."); setTimeout(() => router.push("/dashboard"), 900);
      }
    } catch (e: any) { setErr(e?.message ?? "Something went wrong. Please try again."); } finally { setBusy(false); }
  }
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden items-end overflow-hidden bg-black p-14 lg:flex">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 30% 20%,#1b3bff66,transparent 55%),radial-gradient(ellipse at 80% 90%,#ff3b3033,transparent 50%)" }} />
        <div className="relative"><Logo dark size={44} /><h2 className="mt-10 max-w-[420px] text-5xl">Know before the weather does</h2><p className="mt-5 max-w-[380px] text-white/70">Monitor locations, set alerts and ask Gale about your exposure.</p></div>
      </div>
      <div className="flex items-center justify-center bg-white p-6 text-[#17152e]">
        <form onSubmit={submit} className="w-full max-w-[400px]" noValidate>
          <div className="mb-8 lg:hidden"><Logo size={40} /></div>
          <h1 className="font-sans text-3xl font-bold normal-case tracking-tight" style={{ fontFamily: "var(--font-body)", textTransform: "none" }}>{titles[mode]}</h1>
          <div className="mt-8 grid gap-4">
            {mode === "signup" && <><label className="grid gap-1 text-sm font-semibold">Full name<input className="field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required /></label>
              <label className="grid gap-1 text-sm font-semibold">Company (optional)<input className="field" value={company} onChange={(e) => setCompany(e.target.value)} autoComplete="organization" /></label></>}
            {mode !== "reset" && <label className="grid gap-1 text-sm font-semibold">Email<input className="field" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required /></label>}
            {mode !== "forgot" && <label className="grid gap-1 text-sm font-semibold">{mode === "reset" ? "New password" : "Password"}<input className="field" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "login" ? "current-password" : "new-password"} required /></label>}
          </div>
          {err && <p role="alert" className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{err}</p>}
          {msg && <p role="status" className="mt-4 rounded-md bg-green-50 p-3 text-sm text-green-800">{msg}</p>}
          <button disabled={busy} className="btn btn-blue mt-6 w-full disabled:opacity-60">{busy ? "Please wait…" : { login: "Log in", signup: "Create account", forgot: "Send reset link", reset: "Update password" }[mode]}</button>
          <div className="mt-6 grid gap-2 text-center text-sm">
            {mode === "login" && <><Link className="text-[#0100ff] font-semibold" href="/forgot-password">Forgot your password?</Link><span>New here? <Link className="text-[#0100ff] font-semibold" href="/signup">Create an account</Link></span></>}
            {mode === "signup" && <span>Already registered? <Link className="text-[#0100ff] font-semibold" href="/login">Log in</Link></span>}
            {mode === "forgot" && <Link className="text-[#0100ff] font-semibold" href="/login">Back to log in</Link>}
          </div>
        </form>
      </div>
    </div>
  );
}
