import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Shell } from "@/components/Shell";
import { AgentTabs, StoryCarousel, ApiTabs } from "@/components/home/Interactive";
import { AGENTS, STORIES, API_TABS, NEWS } from "@/lib/home-data";

function Globe() {
  return (
    <svg viewBox="0 0 1440 760" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <radialGradient id="earth" cx="60%" cy="95%" r="75%"><stop offset="0" stopColor="#1a4fa0" /><stop offset=".45" stopColor="#0b2250" /><stop offset="1" stopColor="#000" /></radialGradient>
        <radialGradient id="storm"><stop offset="0" stopColor="#ff3b30" stopOpacity=".7" /><stop offset=".5" stopColor="#ffd60a" stopOpacity=".35" /><stop offset="1" stopColor="#30d158" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="1440" height="760" fill="#000" />
      <ellipse cx="900" cy="1100" rx="1100" ry="760" fill="url(#earth)" />
      {Array.from({ length: 70 }).map((_, i) => <circle key={i} cx={(i * 211) % 1440} cy={(i * 97) % 520} r={(i % 3) * 0.5 + 0.6} fill="#fff" opacity={0.3 + (i % 5) * 0.12} />)}
      <circle cx="350" cy="560" r="170" fill="url(#storm)" /><circle cx="1050" cy="640" r="210" fill="url(#storm)" opacity=".8" />
      <g transform="translate(560 40) rotate(28)"><rect x="0" y="40" width="200" height="50" fill="#9aa3b5" opacity=".9" /><rect x="260" y="40" width="200" height="50" fill="#9aa3b5" opacity=".9" /><rect x="200" y="30" width="60" height="70" fill="#e5e7ee" /></g>
      <path d="M0 150 L520 380" stroke="#ffffff55" strokeWidth="1.5" /><path d="M0 330 L520 540" stroke="#ffffff33" strokeWidth="1.5" />
    </svg>
  );
}

export default function Home() {
  return (
    <Shell>
      {/* 1 Hero */}
      <section className="relative flex min-h-[calc(100vh-97px)] items-center justify-center overflow-hidden text-center">
        <Globe /><div className="absolute inset-0 bg-black/35" />
        <div className="container-x reveal relative py-24">
          <h1 className="mx-auto max-w-[900px] text-[44px] sm:text-6xl md:text-[78px]">From space data to AI weather decisions</h1>
          <p className="mx-auto mt-8 max-w-[740px] text-xl sm:text-2xl">Solve every weather challenge with StormSignal&apos;s space-powered, AI resilience platform.</p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/signup" className="btn btn-blue">Get Started Free</Link><Link href="/contact" className="btn btn-ghost">Talk To Sales</Link>
          </div>
        </div>
      </section>

      {/* 2 New era */}
      <section className="container-x py-10"><div className="relative overflow-hidden rounded-[28px] bg-[#101010] px-6 py-24 text-center">
        <svg className="absolute inset-0 h-full w-full opacity-20" aria-hidden><defs><pattern id="d" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#fff" /></pattern></defs><rect width="100%" height="100%" fill="url(#d)" /></svg>
        <div className="relative"><h2 className="text-4xl md:text-5xl">A new era of atmospheric intelligence</h2>
          <p className="mx-auto mt-6 max-w-[520px] text-xl text-white/90">Humanity&apos;s new standard for observing the atmosphere: continuous, global and in real time.</p>
          <Link href="/space" className="btn btn-blue mt-9">Learn More</Link></div></div></section>

      {/* 3 Only space-powered */}
      <section className="container-x py-24">
        <h2 className="mx-auto max-w-[900px] text-center text-4xl md:text-5xl">The only space-powered, AI platform that turns weather into action</h2>
        <ol className="mt-14 grid gap-10 md:grid-cols-3">
          {["The first commercial weather-sensing constellation, returning cloud-penetrating data from places others can't see.", "AI fuses satellite and global data into adaptive models that sharpen with every pass.", "Sector-specific agents convert that intelligence into automated decisions and a lasting operational advantage."].map((t, i) => (
            <li key={i} className="flex gap-4 text-xl leading-relaxed text-white/90"><span className="font-bold text-white/70">{i + 1}.</span>{t}</li>))}
        </ol>
      </section>

      {/* 4 Agent power */}
      <section className="container-x py-20"><h2 className="mb-12 text-4xl md:text-6xl">Agent power for every industry</h2><AgentTabs agents={AGENTS} /></section>

      {/* 5 Stories carousel */}
      <section className="container-x py-24"><h2 className="mb-3 text-4xl md:text-5xl">How leaders put StormSignal to work</h2>
        <p className="mb-10 text-white/60">Illustrative scenarios showing how teams in each sector use the platform.</p><StoryCarousel stories={STORIES} /></section>

      {/* 6 Most valuable data */}
      <section className="container-x grid items-center gap-12 py-24 lg:grid-cols-[1fr_1.3fr]">
        <div><h2 className="text-4xl md:text-6xl">The most valuable data for AI-powered weather</h2>
          <p className="mt-8 max-w-[480px] text-lg leading-relaxed">Unlock 3× better sensing accuracy, with 20–30% more precise readings and breakthrough satellite performance, delivering real-time data that drives unrivalled forecast precision.</p>
          <Link href="/satellite-data" className="mt-8 inline-flex items-center gap-1 font-semibold">Learn More <ChevronRight size={16} /></Link></div>
        <div className="overflow-hidden rounded-3xl bg-white p-5 text-[#17152e]">
          <div className="h-52 rounded-xl" style={{ background: "radial-gradient(ellipse at 30% 80%,#f0a45a,transparent 45%),linear-gradient(120deg,#0b2a5b,#274b86 55%,#0b1d3f)" }} />
          <div className="mt-4 grid grid-cols-3 gap-3">{[0, 1, 2].map((i) => <div key={i} className="aspect-square rounded-md" style={{ background: `radial-gradient(circle at ${30 + i * 20}% 50%,#1459a8,#cfe3f7 65%)`, border: "1px solid #9aa" }} />)}</div>
        </div>
      </section>

      {/* 7 FOCUS */}
      <section className="container-x grid items-center gap-12 py-20 lg:grid-cols-2">
        <div className="order-2 overflow-hidden rounded-2xl bg-white text-[#17152e] lg:order-1">
          <p className="border-b px-4 py-3 text-sm font-bold">Compare Models</p>
          <div className="grid grid-cols-[110px_repeat(6,1fr)] text-xs">{["StormSignal FOCUS", "Global model A", "Global model B"].flatMap((m, r) => [<div key={m} className="border-b p-3 font-semibold">{m}</div>, ...Array.from({ length: 6 }).map((_, c) => <div key={m + c} className="border-b p-3"><div className="h-4 rounded" style={{ background: r === 0 ? `rgba(1,0,255,${0.25 + c * 0.12})` : `rgba(120,120,140,${0.15 + ((c + r) % 3) * 0.15})` }} /></div>)])}</div>
        </div>
        <div className="order-1 lg:order-2"><h2 className="text-4xl md:text-6xl">Introducing our new global AI FOCUS model</h2>
          <p className="mt-7 max-w-[520px] text-lg leading-relaxed">FOCUS refreshes every 15 minutes at kilometre scale, setting a new bar for the speed and detail of severe-storm forecasting.</p>
          <Link href="/technology/focus" className="btn btn-blue mt-8">Explore FOCUS</Link></div>
      </section>

      {/* 8 API */}
      <section className="container-x py-24"><h2 className="mb-12 max-w-[820px] text-4xl md:text-5xl">Integrate and adapt with a world-class, LLM-ready weather API</h2><ApiTabs tabs={API_TABS} /></section>

      {/* 9 Are you prepared */}
      <section className="py-24"><div className="container-x"><div className="rounded-[28px] bg-gradient-to-br from-[#0100ff] to-[#14143a] px-8 py-20 text-center">
        <h2 className="text-5xl md:text-7xl">Are you prepared?</h2><p className="mx-auto mt-6 max-w-[620px] text-xl">Weather impact is rising everywhere. See how exposed your operations are in minutes, with a free account.</p>
        <Link href="/signup" className="btn btn-light mt-9">Start Free</Link></div></div></section>

      {/* 10 Impact surges */}
      <section className="container-x py-16"><h2 className="mb-10 text-4xl md:text-5xl">Weather impact surges worldwide</h2>
        <div className="grid gap-6 md:grid-cols-4">{[["Tracking Atlantic hurricane season", "#0a3a8a"], ["Record-breaking heat", "#c2410c"], ["Airlines navigate a surge in severe storms", "#4b1d6b"], ["Flood risk reshapes insurance", "#065f46"]].map(([t, c]) => (
          <Link key={t} href="/blog" className="group overflow-hidden rounded-2xl border border-white/15"><div className="h-44 transition group-hover:scale-105" style={{ background: `linear-gradient(150deg,${c},#000)` }} /><p className="bg-black p-5 text-lg font-semibold leading-snug">{t}</p></Link>))}</div></section>

      {/* 11 Global leaders / stats */}
      <section className="container-x py-24"><h2 className="text-4xl md:text-5xl">Global leaders, real outcomes</h2>
        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-white/15 md:grid-cols-4">{[["60+", "Minutes between global sensing passes"], ["80+", "Weather data layers via one API"], ["15 min", "Forecast refresh cadence"], ["27+", "Industries with ready templates"]].map(([n, l]) => (
          <div key={l} className="bg-black p-8"><p className="font-display text-6xl font-bold">{n}</p><p className="mt-3 text-white/70">{l}</p></div>))}</div></section>

      {/* 12 News */}
      <section className="container-x py-20"><div className="mb-10 flex items-end justify-between"><h2 className="text-4xl md:text-5xl">Stories of global impact</h2><Link href="/newsroom" className="hidden font-semibold md:block">View newsroom →</Link></div>
        <div className="grid gap-6 md:grid-cols-4">{NEWS.map((n) => (
          <Link key={n.title} href={n.href} className="card-dark flex flex-col p-6 transition hover:border-white/50"><span className="text-xs font-bold uppercase tracking-widest text-[#6c8bff]">{n.tag} · {n.date}</span><p className="mt-4 flex-1 text-lg font-semibold leading-snug">{n.title}</p><span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold">Read more <ChevronRight size={14} /></span></Link>))}</div></section>

      {/* 13 Final CTA */}
      <section className="container-x py-24 text-center"><h2 className="mx-auto max-w-[800px] text-4xl md:text-6xl">Get the world&apos;s most advanced weather intelligence</h2>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row"><Link href="/signup" className="btn btn-blue">Get Started Free</Link><Link href="/pricing" className="btn btn-ghost">See Pricing</Link></div></section>
    </Shell>
  );
}
