import { getCtx } from "@/lib/profile";
import { Title } from "@/components/dash/ui";
import { Alerts } from "@/components/dash/Alerts";
export const metadata = { title: "Alert rules | StormSignal" };
export default async function Page() {
  const { sb, plan } = await getCtx();
  const [{ data: locs }, { data: rules }] = await Promise.all([sb.from("locations").select("id,name,lat,lon"), sb.from("alert_rules").select("*").order("created_at", { ascending: false })]);
  return <><Title t="Alert rules" s="Define thresholds, then evaluate them against the next 48 hours of forecast." /><Alerts locations={locs ?? []} initial={rules ?? []} /></>;
}
