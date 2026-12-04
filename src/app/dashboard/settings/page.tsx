import { getCtx } from "@/lib/profile";
import { Title } from "@/components/dash/ui";
import { SettingsForm } from "@/components/dash/SettingsForm";
export const metadata = { title: "Settings | StormSignal" };
export default async function Page() { const { user, profile } = await getCtx(); return <><Title t="Settings" s="Manage your profile and password." /><SettingsForm email={user!.email ?? ""} name={profile?.full_name ?? ""} company={profile?.company ?? ""} /></>; }
