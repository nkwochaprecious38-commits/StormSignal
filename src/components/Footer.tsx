import Link from "next/link";
import { FOOTER } from "@/lib/nav";
import { Logo } from "./Logo";
export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black pb-24 pt-16">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-[1.3fr_repeat(5,1fr)]">
          <div><Logo dark size={40} /><p className="mt-4 max-w-[240px] text-sm text-white/60">Space-powered weather intelligence that turns forecasts into decisions.</p>
            <p className="mt-4 text-sm text-white/60">hello@stormsignal.app</p></div>
          {Object.entries(FOOTER).map(([h, links]) => (
            <div key={h}><h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-white/50">{h}</h4>
              <ul className="grid gap-2.5">{links.map(([l, href]) => <li key={l}><Link href={href} className="text-sm text-white/85 hover:text-white hover:underline">{l}</Link></li>)}</ul></div>
          ))}
        </div>
        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row">
          <p>© {new Date().getFullYear()} StormSignal. All rights reserved.</p>
          <p className="flex gap-5"><Link href="/legal/terms">Terms</Link><Link href="/legal/privacy">Privacy</Link><Link href="/status">Status</Link></p>
        </div>
      </div>
    </footer>
  );
}
