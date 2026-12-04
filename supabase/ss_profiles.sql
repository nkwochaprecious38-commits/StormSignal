-- StormSignal's own profile table (the shared "profiles" table belongs to another app and is left untouched)
create table if not exists public.ss_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, company text,
  plan text not null default 'free' check (plan in ('free','starter','pro','business')),
  credits_used int not null default 0,
  created_at timestamptz default now()
);
alter table public.ss_profiles enable row level security;
drop policy if exists "ss own profile read" on public.ss_profiles;
create policy "ss own profile read" on public.ss_profiles for select using (auth.uid() = id);
grant select on public.ss_profiles to authenticated;
grant all on public.ss_profiles to service_role;

create or replace function public.update_my_profile(p_name text, p_company text) returns void
language sql security definer set search_path = public as $$
  update public.ss_profiles set full_name = p_name, company = p_company where id = auth.uid();
$$;
create or replace function public.consume_credit(p_kind text, p_credits int default 1) returns boolean
language plpgsql security definer set search_path = public as $$
declare lim int; used int; pl text;
begin
  select plan, credits_used into pl, used from public.ss_profiles where id = auth.uid();
  if pl is null then return false; end if;
  lim := case pl when 'free' then 25 when 'starter' then 500 when 'pro' then 2500 else 10000 end;
  if used + p_credits > lim then return false; end if;
  update public.ss_profiles set credits_used = credits_used + p_credits where id = auth.uid();
  insert into public.usage_events(user_id, kind, credits) values (auth.uid(), p_kind, p_credits);
  return true;
end $$;
create or replace function public.stormsignal_handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.ss_profiles (id, email, full_name, company)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'company')
  on conflict do nothing;
  return new;
end $$;
-- Only StormSignal test/sign-up users get a row; existing users of other apps are NOT backfilled.
insert into public.ss_profiles (id, email, full_name, company)
select id, email, raw_user_meta_data->>'full_name', raw_user_meta_data->>'company'
from auth.users where email like 'ss.%@example.com' on conflict do nothing;
