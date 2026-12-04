-- Table privileges (this project does not auto-grant them). RLS still restricts rows.
grant usage on schema public to anon, authenticated, service_role;
grant select on public.profiles to authenticated;
grant select, insert, update, delete on public.locations to authenticated;
grant select, insert, update, delete on public.alert_rules to authenticated;
grant select on public.usage_events to authenticated;
grant select, insert, delete on public.ai_messages to authenticated;
grant select, insert on public.payment_claims to authenticated;
grant insert on public.contact_messages to anon, authenticated;
grant all on all tables in schema public to service_role;
grant execute on function public.update_my_profile(text, text) to authenticated;
grant execute on function public.consume_credit(text, int) to authenticated;
