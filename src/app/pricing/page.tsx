import Link from "next/link";
import { Check } from "lucide-react";
import { Shell } from "@/components/Shell";
import { PLANS } from "@/lib/plans";
export const metadata = { title: "Pricing | StormSignal" };
const FAQ = [["How do I upgrade?", "Pick a plan, complete checkout, then submit your payment reference in Billing. Your plan is activated once the payment is confirmed."], ["What is a credit?", "One credit is one weather lookup, alert evaluation or AI message. Credits reset monthly."], ["Can I change plans?", "Yes, at any time. Contact support to move between tiers."], ["Do you offer enterprise terms?", "Yes. Talk to sales for custom limits, SLAs and deployment options."]];
export default function Pricing() {
  return (
    <Shell>
      <section className="container-x py-24 text-center"><h1 className="text-5xl md:text-7xl">Simple pricing, serious weather</h1><p className="mx-auto mt-6 max-w-[620px] text-xl text-white/80">Start free. Upgrade when your operations need more locations, more credits and more automation.</p></section>
      <section className="container-x grid gap-6 pb-24 md:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((p) => (
          <div key={p.id} className={`card-dark flex flex-col p-8 ${p.id === "pro" ? "border-[#0100ff] ring-2 ring-[#0100ff]" : ""}`}>
            {p.id === "pro" && <span className="mb-3 w-fit rounded-full bg-[#0100ff] px-3 py-1 text-xs font-bold">Most popular</span>}
            <h2 className="font-sans text-xl normal-case">{p.name}</h2><p className="mt-1 text-sm text-white/60">{p.blurb}</p>
            <p className="mt-6"><span className="font-display text-6xl font-bold">${p.price}</span><span className="text-white/60"> /month</span></p>
            <ul className="my-8 grid flex-1 gap-3">{p.features.map((f) => <li key={f} className="flex gap-2 text-[15px]"><Check size={18} className="mt-0.5 shrink-0 text-[#6c8bff]" />{f}</li>)}</ul>
            <Link href={p.id === "free" ? "/signup" : `/dashboard/billing?plan=${p.id}`} className={`btn ${p.id === "pro" ? "btn-blue" : "btn-ghost"}`}>{p.id === "free" ? "Start free" : `Choose ${p.name}`}</Link>
          </div>))}
      </section>
      <section className="container-x pb-28"><h2 className="mb-8 text-4xl">Pricing questions</h2><div className="grid gap-4 md:grid-cols-2">{FAQ.map(([q, a]) => <div key={q} className="card-dark p-6"><h3 className="font-bold">{q}</h3><p className="mt-2 text-white/70">{a}</p></div>)}</div></section>
    </Shell>
  );
}
