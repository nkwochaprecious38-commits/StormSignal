import Link from "next/link";
import { getCtx } from "@/lib/profile";
import { Title, Panel } from "@/components/dash/ui";
import { Overview } from "@/components/dash/Overview";
export const metadata = { title: "Dashboard | StormSignal" };
export default async function Page() {
  const { sb, user, profile, plan } = await getCtx();
  const { data: locs } = await sb.from("locations").select("*").order("created_at");
  const { count: rules } = await sb.from("alert_rules").select("*", { count: "exact", head: true }).eq("active", true);
  const used = profile?.credits_used ?? 0;
  return (<>
    <Title t={`Welcome${profile?.full_name ? ", " + profile.full_name.split(" ")[0] : ""}`} s="Your weather operations at a glance." />
    <div className="mb-8 grid gap-4 md:grid-cols-4">
      {[["Locations", `${locs?.length ?? 0} / ${plan.locations}`], ["Active alert rules", String(rules ?? 0)], ["Credits used", `${used} / ${plan.credits}`], ["Plan", plan.name]].map(([a, b]) => <Panel key={a}><p className="text-sm text-white/60">{a}</p><p className="mt-2 font-display text-4xl font-bold">{b}</p></Panel>)}
    </div>
    {locs?.length ? <Overview locations={locs.map((l) => ({ id: l.id, name: l.name, lat: l.lat, lon: l.lon }))} />
      : <Panel className="text-center"><p className="text-lg font-semibold">No locations yet</p><p className="mt-1 text-white/60">Add a site, depot or city to start monitoring.</p><Link href="/dashboard/locations" className="btn btn-blue mt-5">Add your first location</Link></Panel>}
  </>);
}
