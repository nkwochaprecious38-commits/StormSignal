"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { ChevronDown, ChevronRight, ChevronLeft } from "lucide-react";

export type Agent = { key: string; name: string; industry: string; blurb: string; href: string; missions: { title: string; body: string; stat: string }[] };

export function AgentTabs({ agents }: { agents: Agent[] }) {
  const [a, setA] = useState(0); const [m, setM] = useState(0);
  const cur = agents[a];
  return (
    <div>
      <div role="tablist" className="flex gap-2 overflow-x-auto pb-2">
        {agents.map((x, i) => (
          <button key={x.key} role="tab" aria-selected={i === a} onClick={() => { setA(i); setM(0); }}
            className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition ${i === a ? "border-white bg-white text-black" : "border-white/25 text-white/80 hover:border-white"}`}>{x.industry}</button>
        ))}
      </div>
      <div className="reveal mt-10" key={cur.key}>
        <h3 className="font-display text-4xl font-bold uppercase md:text-5xl">{cur.name}</h3>
        <p className="mt-4 max-w-[760px] text-[17px] leading-relaxed text-white/90">{cur.blurb} <Link href={cur.href} className="inline-flex items-center gap-1 font-semibold underline">Learn More <ChevronRight size={15} /></Link></p>
        <div className="mt-12 grid gap-10 lg:grid-cols-[400px_1fr]">
          <div>
            <p className="mb-5 font-semibold text-white/55">Agent Mission Spotlight</p>
            {cur.missions.map((x, i) => (
              <div key={x.title} className={i ? "border-t border-white/20" : ""}>
                <button onClick={() => setM(i)} className="flex w-full items-start gap-3 py-5 text-left text-lg font-semibold" aria-expanded={i === m}>
                  {i === m ? <ChevronDown className="mt-1 shrink-0" size={18} /> : <ChevronRight className="mt-1 shrink-0" size={18} />}{x.title}
                </button>
                {i === m && <p className="pb-6 pl-8 text-[16px] leading-relaxed text-white/60">{x.body}</p>}
              </div>
            ))}
          </div>
          <MissionVisual title={cur.missions[m].title} stat={cur.missions[m].stat} />
        </div>
      </div>
    </div>
  );
}

function MissionVisual({ title, stat }: { title: string; stat: string }) {
  return (
    <div className="relative min-h-[360px] overflow-hidden rounded-3xl bg-[#101114] p-6 ring-1 ring-white/10">
      <svg viewBox="0 0 600 360" className="absolute inset-0 h-full w-full opacity-90" aria-hidden>
        <defs><pattern id="g" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#ffffff10" /></pattern></defs>
        <rect width="600" height="360" fill="url(#g)" />
        {[["#2ecc40", 150, 100], ["#ffdc00", 118, 76], ["#ff4136", 86, 54], ["#b10dc9", 54, 36]].map(([c, rx, ry], i) => (
          <ellipse key={i} cx="330" cy="150" rx={rx as number} ry={ry as number} fill="none" stroke={c as string} strokeWidth="3" transform="rotate(-18 330 150)" />
        ))}
        <circle cx="300" cy="140" r="7" fill="#ff3b30" />
      </svg>
      <div className="absolute bottom-5 left-5 right-5 rounded-xl bg-black/80 p-4 backdrop-blur ring-1 ring-white/10 sm:right-auto sm:w-[320px]">
        <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">Prior notice · Moderate</span>
        <p className="mt-2 text-[15px] font-bold">{title}</p>
        <p className="mt-1 text-sm text-white/70">{stat}</p>
        <div className="mt-3 h-1.5 rounded-full bg-gradient-to-r from-lime-400 via-yellow-300 via-35% via-red-500 via-60% to-fuchsia-500" />
      </div>
    </div>
  );
}

export type Story = { org: string; title: string; who: string; quote: string; href: string; hue: string };
export function StoryCarousel({ stories }: { stories: Story[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const by = (d: number) => ref.current?.scrollBy({ left: d * 390, behavior: "smooth" });
  return (
    <div className="relative">
      <button aria-label="Previous" onClick={() => by(-1)} className="absolute -left-4 top-[40%] z-10 hidden h-12 w-12 items-center justify-center rounded-full bg-white text-black shadow-xl md:flex"><ChevronLeft /></button>
      <div ref={ref} className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none]">
        {stories.map((s) => (
          <article key={s.org} className="w-[84vw] shrink-0 snap-start overflow-hidden rounded-3xl border border-white/25 bg-black sm:w-[366px]">
            <div className="relative h-[320px]" style={{ background: s.hue }}>
              <span className="absolute left-1/2 top-1/2 flex h-[76px] w-[76px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/70 text-3xl text-black">▶</span>
            </div>
            <div className="p-6">
              <p className="text-2xl font-bold">{s.org}</p>
              <p className="mt-4 text-[15px] font-semibold text-white/60">{s.who}</p>
              <p className="mt-4 min-h-[78px] text-[16px] leading-relaxed">{s.quote}</p>
              <Link href={s.href} className="mt-5 inline-flex items-center gap-1 font-semibold">{s.title} <ChevronRight size={15} /></Link>
            </div>
          </article>
        ))}
      </div>
      <button aria-label="Next" onClick={() => by(1)} className="absolute -right-4 top-[40%] z-10 hidden h-12 w-12 items-center justify-center rounded-full bg-white text-black shadow-xl md:flex"><ChevronRight /></button>
    </div>
  );
}

export function ApiTabs({ tabs }: { tabs: { label: string; code: string; desc: string }[] }) {
  const [i, setI] = useState(0);
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
      <div>
        <div className="flex flex-wrap gap-2">{tabs.map((t, k) => (
          <button key={t.label} onClick={() => setI(k)} className={`rounded-full px-5 py-2 text-sm font-semibold ${k === i ? "bg-[#0100ff]" : "border border-white/25 text-white/80"}`}>{t.label}</button>))}</div>
        <p className="mt-6 max-w-[480px] text-[17px] leading-relaxed text-white/85">{tabs[i].desc}</p>
        <Link href="/weather-api" className="mt-6 inline-flex items-center gap-1 font-semibold">Explore the Weather API <ChevronRight size={15} /></Link>
      </div>
      <pre className="overflow-x-auto rounded-2xl bg-[#0b0b10] p-6 text-[13px] leading-6 text-[#9fe3ff] ring-1 ring-white/10"><code>{tabs[i].code}</code></pre>
    </div>
  );
}
