import { getCtx } from "@/lib/profile";
import { PLANS } from "@/lib/plans";
import { Title, Panel } from "@/components/dash/ui";
import { ClaimForm } from "@/components/dash/ClaimForm";
export const metadata = { title: "Billing | StormSignal" };
export default async function Page({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { sb, plan } = await getCtx(); const want = (await searchParams).plan;
  const { data: claims } = await sb.from("payment_claims").select("*").order("created_at", { ascending: false }).limit(10);
  return <><Title t="Billing" s={`You are on the ${plan.name} plan.`} />
    <Panel className="mb-6 text-sm text-white/75"><b className="text-white">How upgrades work.</b> Pay on the secure checkout page, then submit the payment reference from your receipt below. A redirect alone never upgrades your account: your plan activates only after the payment is verified by an administrator or the payment webhook.</Panel>
    <div className="grid gap-5 md:grid-cols-3">{PLANS.filter((p) => p.id !== "free").map((p) => (
      <Panel key={p.id} className={want === p.id ? "ring-2 ring-[#0100ff]" : ""}><h2 className="font-sans text-xl normal-case">{p.name}{plan.id === p.id && <span className="ml-2 rounded bg-emerald-500/20 px-2 py-0.5 text-xs text-emerald-300">Current</span>}</h2>
        <p className="mt-2 font-display text-5xl font-bold">${p.price}<span className="text-base text-white/50">/mo</span></p><p className="mt-2 text-sm text-white/60">{p.credits.toLocaleString()} credits · {p.locations} locations</p>
        {p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-blue mt-5 w-full">Pay for {p.name}</a> : <p className="mt-5 text-sm text-amber-300">Checkout link not configured.</p>}</Panel>))}</div>
    <h2 className="mb-3 mt-10 text-2xl">I have paid</h2><ClaimForm defaultPlan={want} />
    <h2 className="mb-3 mt-10 text-2xl">Payment claims</h2><Panel>{!claims?.length ? <p className="text-white/60">No claims submitted.</p> : <ul className="divide-y divide-white/10">{claims.map((c) => <li key={c.id} className="flex justify-between py-3 text-sm"><span>{c.plan} · ref {c.reference}</span><span className={c.status === "approved" ? "text-emerald-300" : c.status === "rejected" ? "text-red-300" : "text-amber-300"}>{c.status}</span></li>)}</ul>}</Panel></>;
}
