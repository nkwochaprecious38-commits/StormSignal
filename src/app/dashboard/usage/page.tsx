import { getCtx } from "@/lib/profile";
import { Title, Panel } from "@/components/dash/ui";
export const metadata = { title: "Usage | StormSignal" };
export default async function Page() {
  const { sb, profile, plan } = await getCtx(); const used = profile?.credits_used ?? 0; const pct = Math.min(100, Math.round((used / plan.credits) * 100));
  const { data: ev } = await sb.from("usage_events").select("kind,credits,created_at").order("created_at", { ascending: false }).limit(25);
  return <><Title t="Usage" s="Credits reset monthly when your plan is renewed." />
    <Panel className="mb-6"><div className="flex justify-between text-sm"><span>{used} of {plan.credits} credits</span><span>{pct}%</span></div><div className="mt-3 h-3 overflow-hidden rounded-full bg-white/10"><div className="h-full bg-[#0100ff]" style={{ width: `${pct}%` }} /></div></Panel>
    <Panel><h2 className="font-sans text-lg normal-case">Recent activity</h2>{!ev?.length ? <p className="mt-3 text-white/60">No activity yet.</p> : <table className="mt-4 w-full text-sm"><thead className="text-left text-white/50"><tr><th className="pb-2">Type</th><th>Credits</th><th className="text-right">When</th></tr></thead><tbody>{ev.map((e, i) => <tr key={i} className="border-t border-white/10"><td className="py-2">{e.kind.replace("_", " ")}</td><td>{e.credits}</td><td className="text-right text-white/60">{new Date(e.created_at).toLocaleString()}</td></tr>)}</tbody></table>}</Panel></>;
}
