-- StormSignal schema. Run once in Supabase Dashboard > SQL Editor.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, company text,
  plan text not null default 'free' check (plan in ('free','starter','pro','business')),
  credits_used int not null default 0,
  created_at timestamptz default now()
);
-- If a profiles table already exists (shared project), add the columns StormSignal needs
alter table public.profiles add column if not exists email text;
alter table public.profiles add column if not exists full_name text;
alter table public.profiles add column if not exists company text;
alter table public.profiles add column if not exists plan text not null default 'free';
alter table public.profiles add column if not exists credits_used int not null default 0;
alter table public.profiles add column if not exists created_at timestamptz default now();

create table if not exists public.locations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null, lat double precision not null, lon double precision not null,
  created_at timestamptz default now()
);
create table if not exists public.alert_rules (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  location_id uuid references public.locations(id) on delete cascade,
  metric text not null check (metric in ('temperature','wind_speed','precipitation','uv_index')),
  operator text not null check (operator in ('>','<')),
  threshold double precision not null,
  active boolean not null default true,
  created_at timestamptz default now()
);
create table if not exists public.usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null, credits int not null default 1,
  created_at timestamptz default now()
);
create table if not exists public.ai_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user','assistant')), content text not null,
  created_at timestamptz default now()
);
create table if not exists public.payment_claims (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan text not null check (plan in ('starter','pro','business')),
  reference text not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz default now()
);
alter table public.profiles enable row level security;
alter table public.locations enable row level security;
alter table public.alert_rules enable row level security;
alter table public.usage_events enable row level security;
alter table public.ai_messages enable row level security;
alter table public.payment_claims enable row level security;

drop policy if exists "stormsignal own profile read" on public.profiles;
create policy "stormsignal own profile read" on public.profiles for select using (auth.uid() = id);
-- plan and credits are NOT user-updatable: only name/company via the function below
create or replace function public.update_my_profile(p_name text, p_company text) returns void
language sql security definer set search_path = public as $$
  update public.profiles set full_name = p_name, company = p_company where id = auth.uid();
$$;
create policy "own locations" on public.locations for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own rules" on public.alert_rules for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own usage read" on public.usage_events for select using (auth.uid() = user_id);
create policy "own messages" on public.ai_messages for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own claims read" on public.payment_claims for select using (auth.uid() = user_id);
create policy "own claims insert" on public.payment_claims for insert with check (auth.uid() = user_id and status = 'pending');

-- Usage metering (server-side, security definer so users cannot edit counters)
create or replace function public.consume_credit(p_kind text, p_credits int default 1) returns boolean
language plpgsql security definer set search_path = public as $$
declare lim int; used int; pl text;
begin
  select plan, credits_used into pl, used from public.profiles where id = auth.uid();
  lim := case pl when 'free' then 25 when 'starter' then 500 when 'pro' then 2500 else 10000 end;
  if used + p_credits > lim then return false; end if;
  update public.profiles set credits_used = credits_used + p_credits where id = auth.uid();
  insert into public.usage_events(user_id, kind, credits) values (auth.uid(), p_kind, p_credits);
  return true;
end $$;

create or replace function public.stormsignal_handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, company)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'company')
  on conflict do nothing;
  return new;
end $$;
drop trigger if exists stormsignal_on_auth_user_created on auth.users;
create trigger stormsignal_on_auth_user_created after insert on auth.users for each row execute function public.stormsignal_handle_new_user();
-- backfill users created before this migration
insert into public.profiles (id, email) select id, email from auth.users on conflict do nothing;

-- Contact form (public insert only)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null, email text not null, company text, message text not null,
  created_at timestamptz default now()
);
alter table public.contact_messages enable row level security;
create policy "anyone can send contact" on public.contact_messages for insert to anon, authenticated with check (true);

-- Grants (also in supabase/grants.sql)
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

-- NOTE: profile storage moved to its own table. Run supabase/ss_profiles.sql after this file.
