"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";
import { NAV } from "@/lib/nav";
import { Logo } from "./Logo";
import { supabaseBrowser } from "@/lib/supabase-browser";

export function Header() {
  const [bar, setBar] = useState(true);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => {
    const sb = supabaseBrowser();
    sb.auth.getUser().then(({ data }) => setSignedIn(!!data.user));
    const { data: sub } = sb.auth.onAuthStateChange((_e, s) => setSignedIn(!!s?.user));
    return () => sub.subscription.unsubscribe();
  }, []);
  return (
    <>
      {bar && (
        <div className="relative flex h-10 items-center justify-center bg-black px-10 text-[13px]">
          <Link href="/space/deepsky" className="underline underline-offset-2 truncate">DeepSky: The Early Warning Constellation, and the Five Instruments It Will Carry</Link>
          <button aria-label="Dismiss announcement" onClick={() => setBar(false)} className="absolute right-4"><X size={16} /></button>
        </div>
      )}
      <header className="sticky top-0 z-50 border-b border-black/5 bg-white text-[#17152e]" onMouseLeave={() => setOpen(null)}>
        <div className="container-x flex h-[57px] items-center justify-between">
          <Logo />
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
            {NAV.map((n) => (
              <div key={n.label} onMouseEnter={() => setOpen(n.label)} className="relative">
                <Link href={n.href} className="flex items-center gap-1 px-6 py-[18px] text-[14px] font-semibold hover:text-[#0100ff]">{n.label}<ChevronDown size={13} className={open === n.label ? "rotate-180 transition" : "transition"} /></Link>
              </div>
            ))}
          </nav>
          <div className="hidden lg:flex items-center gap-4">
            {signedIn ? <Link href="/dashboard" className="text-[14px] font-semibold">Dashboard</Link>
              : <Link href="/login" className="flex items-center gap-1 text-[14px] font-semibold">Log In <ChevronRight size={14} /></Link>}
            <Link href={signedIn ? "/dashboard" : "/signup"} className="bg-[#0100ff] px-5 py-2 text-[14px] font-semibold text-white hover:bg-[#2f2fff]">{signedIn ? "Open App" : "Get Started"}</Link>
          </div>
          <button className="lg:hidden" aria-label="Menu" onClick={() => setMobile(!mobile)}>{mobile ? <X /> : <Menu />}</button>
        </div>
        {NAV.map((n) => open === n.label && (
          <div key={n.label} className="absolute inset-x-0 top-full hidden border-t border-black/5 bg-white shadow-2xl lg:block">
            <div className="container-x grid gap-10 py-8" style={{ gridTemplateColumns: `repeat(${n.groups.length}, minmax(0,1fr))` }}>
              {n.groups.map((g, i) => (
                <div key={i}>
                  {g.title && <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#0100ff]">{g.title}</p>}
                  <ul className="grid gap-1">
                    {g.items.map((it) => (
                      <li key={it.label}><Link href={it.href} onClick={() => setOpen(null)} className="block rounded-md p-2 hover:bg-[#f4f4ff]">
                        <span className="text-[14px] font-semibold">{it.label}</span>
                        {it.desc && <span className="mt-0.5 block text-[13px] text-[#17152e]/65">{it.desc}</span>}
                      </Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {n.cta && <div className="border-t border-black/5 bg-[#f7f7f7]"><div className="container-x py-3"><Link className="text-sm font-semibold text-[#0100ff]" href={n.cta.href}>{n.cta.label} →</Link></div></div>}
          </div>
        ))}
        {mobile && (
          <div className="max-h-[80vh] overflow-y-auto border-t bg-white px-5 pb-6 lg:hidden">
            {NAV.map((n) => (
              <details key={n.label} className="border-b border-black/10 py-3">
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">{n.label}<ChevronDown size={16} /></summary>
                <div className="mt-2 grid gap-1 pl-2">
                  {n.groups.flatMap((g) => g.items).map((it) => <Link key={it.label} onClick={() => setMobile(false)} href={it.href} className="py-1.5 text-sm text-[#17152e]/80">{it.label}</Link>)}
                </div>
              </details>
            ))}
            <div className="mt-5 grid gap-3">
              <Link href="/login" className="border border-[#17152e] py-3 text-center font-semibold">Log In</Link>
              <Link href="/signup" className="bg-[#0100ff] py-3 text-center font-semibold text-white">Get Started</Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
