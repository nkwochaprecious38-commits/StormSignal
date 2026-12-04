import Link from "next/link";
import { redirect } from "next/navigation";
import { LayoutDashboard, MapPin, BellRing, Terminal, Bot, BarChart3, CreditCard, Settings, ShieldCheck } from "lucide-react";
import { getCtx } from "@/lib/profile";
import { isAdmin } from "@/lib/admin";
import { Logo } from "@/components/Logo";
import { SignOut } from "@/components/dash/SignOut";
const LINKS = [["/dashboard", "Overview", LayoutDashboard], ["/dashboard/locations", "Locations", MapPin], ["/dashboard/alerts", "Alert rules", BellRing], ["/dashboard/explorer", "API explorer", Terminal], ["/dashboard/assistant", "Gale AI", Bot], ["/dashboard/usage", "Usage", BarChart3], ["/dashboard/billing", "Billing", CreditCard], ["/dashboard/settings", "Settings", Settings]] as const;
export default async function DashLayout({ children }: { children: React.ReactNode }) {
  const { user, profile, plan, schemaMissing } = await getCtx(); if (!user) redirect("/login");
  const admin = isAdmin(user.email);
  return (
    <div className="min-h-screen bg-[#07070a] lg:grid lg:grid-cols-[250px_1fr]">
      <aside className="border-b border-white/10 p-4 lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r lg:p-6">
        <div className="flex items-center justify-between lg:block"><Logo dark /><div className="lg:hidden"><SignOut /></div></div>
        <nav className="mt-4 flex gap-1 overflow-x-auto lg:mt-8 lg:grid" aria-label="Dashboard">
          {LINKS.map(([h, l, Icon]) => <Link key={h} href={h} className="flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white"><Icon size={17} />{l}</Link>)}
          {admin && <Link href="/dashboard/admin" className="flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-amber-300 hover:bg-white/10"><ShieldCheck size={17} />Admin</Link>}
        </nav>
        <div className="mt-8 hidden lg:block"><p className="truncate text-sm text-white/60">{profile?.full_name || user.email}</p><p className="mt-1 text-xs uppercase tracking-widest text-[#6c8bff]">{plan.name} plan</p><div className="mt-4"><SignOut /></div></div>
      </aside>
      <div className="min-w-0 p-5 lg:p-10">
        {schemaMissing && <div role="alert" className="mb-6 rounded-xl border border-amber-400/40 bg-amber-400/10 p-4 text-sm text-amber-200"><b>Database setup needed.</b> Run <code>supabase/migration.sql</code> in the Supabase SQL Editor, then reload. Auth works, but app data tables don&apos;t exist yet.</div>}
        {children}
      </div>
    </div>
  );
}
