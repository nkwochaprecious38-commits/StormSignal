import { supabaseServer } from "./supabase-server";
import { planById } from "./plans";
export async function getCtx() {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  const { data: profile, error } = user ? await sb.from("ss_profiles").select("*").eq("id", user.id).maybeSingle() : { data: null, error: null };
  const plan = planById(profile?.plan ?? "free");
  return { sb, user, profile, plan, schemaMissing: !!error && /relation|schema cache|does not exist/i.test(error.message), error };
}
