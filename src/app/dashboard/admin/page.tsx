import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getCtx } from "@/lib/profile";
import { adminClient, isAdmin } from "@/lib/admin";
import { Title, Panel } from "@/components/dash/ui";
export const metadata = { title: "Admin | StormSignal" };
async function decide(fd: FormData) {
  "use server";
  const { user } = await getCtx(); if (!user || !isAdmin(user.email)) return;
  const admin = adminClient(); if (!admin) return;
  const id = String(fd.get("id")); const ok = fd.get("decision") === "approve";
  const { data: c } = await admin.from("payment_claims").select("*").eq("id", id).eq("status", "pending").maybeSingle(); if (!c) return;
  if (ok) await admin.from("ss_profiles").update({ plan: c.plan, credits_used: 0 }).eq("id", c.user_id);
  await admin.from("payment_claims").update({ status: ok ? "approved" : "rejected" }).eq("id", id);
  revalidatePath("/dashboard/admin");
}
export default async function Page() {
  const { user } = await getCtx(); if (!user || !isAdmin(user.email)) redirect("/dashboard");
  const admin = adminClient();
  if (!admin) return <><Title t="Admin" /><Panel className="text-amber-200">Set <code>SUPABASE_SERVICE_ROLE_KEY</code> on the server to review payment claims.</Panel></>;
  const { data } = await admin.from("payment_claims").select("*").order("created_at", { ascending: false }).limit(50);
  const ids = [...new Set((data ?? []).map((c) => c.user_id))]; const { data: ps } = ids.length ? await admin.from("ss_profiles").select("id,email").in("id", ids) : { data: [] };
  const em = (id: string) => ps?.find((p) => p.id === id)?.email ?? id;
  return <><Title t="Payment claims" s="Verify each reference in your Selar dashboard before approving." /><Panel>{!data?.length ? <p className="text-white/60">No claims.</p> : <ul className="divide-y divide-white/10">{data.map((c) => <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 py-4 text-sm"><span><b>{em(c.user_id)}</b> → {c.plan}<span className="block text-white/50">ref {c.reference} · {c.status}</span></span>
    {c.status === "pending" && <form action={decide} className="flex gap-2"><input type="hidden" name="id" value={c.id} /><button name="decision" value="approve" className="rounded bg-emerald-600 px-3 py-1.5">Approve</button><button name="decision" value="reject" className="rounded bg-red-600 px-3 py-1.5">Reject</button></form>}</li>)}</ul>}</Panel></>;
}
