"use client";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase-browser";
export function SignOut() {
  const r = useRouter();
  return <button onClick={async () => { await supabaseBrowser().auth.signOut(); r.push("/"); r.refresh(); }} className="rounded-md border border-white/25 px-3 py-1.5 text-sm hover:bg-white hover:text-black">Log out</button>;
}
