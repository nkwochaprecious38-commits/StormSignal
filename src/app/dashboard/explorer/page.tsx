import { Title } from "@/components/dash/ui";
import { Explorer } from "@/components/dash/Explorer";
export const metadata = { title: "API explorer | StormSignal" };
export default function Page() { return <><Title t="API explorer" s="Run live weather requests. Each request uses 1 credit." /><Explorer /></>; }
