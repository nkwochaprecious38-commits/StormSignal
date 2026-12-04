import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { PAGES } from "@/lib/pages";

export function generateStaticParams() { return Object.keys(PAGES).map((k) => ({ slug: k.split("/") })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }) {
  const p = PAGES[(await params).slug.join("/")]; return { title: p ? `${p.title} | StormSignal` : "StormSignal" };
}
export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const key = (await params).slug.join("/"); const p = PAGES[key]; if (!p) notFound();
  return (
    <Shell>
      <section className="relative overflow-hidden border-b border-white/10 py-28 text-center">
        <div className="absolute inset-0 opacity-60" style={{ background: "radial-gradient(ellipse at 50% 120%,#1b3bff55,transparent 60%)" }} />
        <div className="container-x reveal relative"><p className="mb-5 text-xs font-bold uppercase tracking-[.25em] text-[#6c8bff]">{p.eyebrow}</p>
          <h1 className="mx-auto max-w-[900px] text-5xl md:text-7xl">{p.title}</h1>
          <p className="mx-auto mt-7 max-w-[680px] text-xl text-white/85">{p.sub}</p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row"><Link href="/signup" className="btn btn-blue">Get Started Free</Link><Link href="/contact" className="btn btn-ghost">Talk To Sales</Link></div></div>
      </section>
      <section className="container-x py-24"><div className={`grid gap-6 ${p.cards.length > 4 ? "md:grid-cols-3" : p.cards.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
        {p.cards.map(([t, d]) => <div key={t} className="card-dark p-8 transition hover:border-white/40"><h3 className="text-xl font-bold">{t}</h3><p className="mt-3 leading-relaxed text-white/70">{d}</p></div>)}</div></section>
      <section className="container-x grid items-center gap-12 py-12 lg:grid-cols-2">
        <div><h2 className="text-4xl md:text-5xl">{p.splitTitle}</h2><p className="mt-6 max-w-[520px] text-lg leading-relaxed text-white/85">{p.splitBody}</p></div>
        <div className="grid grid-cols-3 gap-px overflow-hidden rounded-3xl bg-white/15">{p.stats.map(([n, l]) => <div key={l} className="bg-[#0c0c0e] p-6 text-center"><p className="font-display text-4xl font-bold md:text-5xl">{n}</p><p className="mt-2 text-sm text-white/65">{l}</p></div>)}</div>
      </section>
      {p.steps && <section className="container-x py-20"><h2 className="mb-10 text-4xl">How it works</h2><ol className="grid gap-6 md:grid-cols-3">{p.steps.map(([t, d], i) => <li key={t} className="card-dark p-8"><span className="font-display text-5xl text-[#6c8bff]">0{i + 1}</span><h3 className="mt-3 text-xl font-bold">{t}</h3><p className="mt-2 text-white/70">{d}</p></li>)}</ol></section>}
      <section className="container-x py-24 text-center"><h2 className="text-4xl md:text-5xl">Ready to see it with your data?</h2><div className="mt-8 flex justify-center gap-4"><Link href="/signup" className="btn btn-blue">Create free account</Link><Link href="/pricing" className="btn btn-ghost">View pricing</Link></div></section>
    </Shell>
  );
}
