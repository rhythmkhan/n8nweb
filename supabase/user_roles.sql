create table if not exists public.user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'member' check (role in ('admin', 'member')),
  permissions jsonb not null default '[]'::jsonb,
  status text not null default 'active',
  plan text,
  team text,
  region text,
  promoted_by uuid references auth.users(id),
  promoted_by_name text,
  promoted_at timestamptz,
  last_active_at timestamptz,
  last_active_ip inet,
  last_active_location text,
  last_active_device text,
  device_os text,
  device_browser text,
  app_version text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_user_roles_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists user_roles_set_updated_at on public.user_roles;
create trigger user_roles_set_updated_at
before update on public.user_roles
for each row execute procedure public.set_user_roles_updated_at();

alter table public.user_roles enable row level security;

create policy "user_roles_read_own"
  on public.user_roles
  for select
  to authenticated
  using (auth.uid() = user_id);
