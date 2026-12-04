import { getCtx } from "@/lib/profile";
import { Title } from "@/components/dash/ui";
import { Locations } from "@/components/dash/Locations";
export const metadata = { title: "Locations | StormSignal" };
export default async function Page() {
  const { sb, plan } = await getCtx(); const { data } = await sb.from("locations").select("*").order("created_at", { ascending: false });
  return <><Title t="Locations" s={`Sites you monitor. Your ${plan.name} plan allows ${plan.locations}.`} /><Locations initial={data ?? []} limit={plan.locations} /></>;
}
