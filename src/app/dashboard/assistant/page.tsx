import { getCtx } from "@/lib/profile";
import { Title } from "@/components/dash/ui";
import { Assistant } from "@/components/dash/Assistant";
export const metadata = { title: "Gale AI | StormSignal" };
export default async function Page() {
  const { sb } = await getCtx(); const { data } = await sb.from("ai_messages").select("role,content").order("created_at", { ascending: true }).limit(40);
  return <><Title t="Gale AI" s="Ask about the weather at your saved locations. Answers are grounded in live forecast data. 1 credit per message." /><Assistant initial={(data ?? []) as any} configured={!!process.env.GEMINI_API_KEY} /></>;
}
