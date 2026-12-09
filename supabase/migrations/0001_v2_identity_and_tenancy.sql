-- AULA ICFES PROFESIONAL V2
-- Foundation: multi-institution identity, memberships, platform administrators and audit.
-- IMPORTANT: This migration is intentionally NOT applied to the legacy project.
-- Apply only to the dedicated V2 Supabase project after review and backup.

begin;

create schema if not exists app_private;
revoke all on schema app_private from public, anon;
grant usage on schema app_private to authenticated;

create table if not exists public.v2_institutions (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) between 2 and 180),
  institution_code text unique,
  department text,
  municipality text,
  status text not null default 'active' check (status in ('active','suspended','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.v2_user_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null check (length(trim(full_name)) between 2 and 180),
  email text,
  phone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.v2_platform_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  granted_at timestamptz not null default now(),
  granted_by uuid references auth.users(id),
  note text
);

create table if not exists public.v2_institution_memberships (
  id uuid primary key default gen_random_uuid(),
  institution_id uuid not null references public.v2_institutions(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('rector','coordinador','secretaria','docente','estudiante')),
  status text not null default 'pending' check (status in ('pending','active','suspended','revoked')),
  permissions jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (institution_id, user_id)
);

create table if not exists public.v2_audit_logs (
  id bigint generated always as identity primary key,
  institution_id uuid references public.v2_institutions(id) on delete set null,
  actor_user_id uuid not null references auth.users(id),
  action text not null check (length(trim(action)) between 2 and 120),
  resource_type text not null check (length(trim(resource_type)) between 2 and 80),
  resource_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists v2_memberships_user_status_idx
  on public.v2_institution_memberships(user_id, status);
create index if not exists v2_memberships_institution_role_idx
  on public.v2_institution_memberships(institution_id, role, status);
create index if not exists v2_audit_logs_institution_created_idx
  on public.v2_audit_logs(institution_id, created_at desc);

create or replace function app_private.v2_is_platform_admin()
returns boolean
language sql
stable
security definer
set search_path = pg_catalog, public
as $$
  select exists (
    select 1 from public.v2_platform_admins a
    where a.user_id = (select auth.uid())
  );
$$;

create or replace function app_private.v2_is_member(_institution_id uuid)
returns boolean
language sql
stable
security definer
set search_path = pg_catalog, public
as $$
  select exists (
    select 1 from public.v2_institution_memberships m
    where m.institution_id = _institution_id
      and m.user_id = (select auth.uid())
      and m.status = 'active'
  );
$$;

create or replace function app_private.v2_has_institution_role(
  _institution_id uuid,
  _roles text[]
)
returns boolean
language sql
stable
security definer
set search_path = pg_catalog, public
as $$
  select exists (
    select 1 from public.v2_institution_memberships m
    where m.institution_id = _institution_id
      and m.user_id = (select auth.uid())
      and m.status = 'active'
      and m.role = any(_roles)
  );
$$;

revoke all on function app_private.v2_is_platform_admin() from public, anon;
revoke all on function app_private.v2_is_member(uuid) from public, anon;
revoke all on function app_private.v2_has_institution_role(uuid,text[]) from public, anon;
grant execute on function app_private.v2_is_platform_admin() to authenticated;
grant execute on function app_private.v2_is_member(uuid) to authenticated;
grant execute on function app_private.v2_has_institution_role(uuid,text[]) to authenticated;

alter table public.v2_institutions enable row level security;
alter table public.v2_user_profiles enable row level security;
alter table public.v2_platform_admins enable row level security;
alter table public.v2_institution_memberships enable row level security;
alter table public.v2_audit_logs enable row level security;

-- The global platform administrator list is managed only by trusted server-side operations.
revoke all on public.v2_platform_admins from anon, authenticated;
grant all on public.v2_platform_admins to service_role;

grant select, insert, update, delete on public.v2_institutions to authenticated;
grant select, insert, update, delete on public.v2_user_profiles to authenticated;
grant select, insert, update, delete on public.v2_institution_memberships to authenticated;
grant select, insert on public.v2_audit_logs to authenticated;
grant usage, select on sequence public.v2_audit_logs_id_seq to authenticated;

drop policy if exists v2_institutions_read_members on public.v2_institutions;
create policy v2_institutions_read_members
on public.v2_institutions for select to authenticated
using (app_private.v2_is_platform_admin() or app_private.v2_is_member(id));

drop policy if exists v2_institutions_platform_admin_insert on public.v2_institutions;
create policy v2_institutions_platform_admin_insert
on public.v2_institutions for insert to authenticated
with check (app_private.v2_is_platform_admin());

drop policy if exists v2_institutions_platform_admin_update on public.v2_institutions;
create policy v2_institutions_platform_admin_update
on public.v2_institutions for update to authenticated
using (app_private.v2_is_platform_admin())
with check (app_private.v2_is_platform_admin());

drop policy if exists v2_institutions_platform_admin_delete on public.v2_institutions;
create policy v2_institutions_platform_admin_delete
on public.v2_institutions for delete to authenticated
using (app_private.v2_is_platform_admin());

drop policy if exists v2_profiles_read_self_or_colleague on public.v2_user_profiles;
create policy v2_profiles_read_self_or_colleague
on public.v2_user_profiles for select to authenticated
using (
  user_id = (select auth.uid())
  or app_private.v2_is_platform_admin()
  or exists (
    select 1 from public.v2_institution_memberships mine
    join public.v2_institution_memberships theirs
      on theirs.institution_id = mine.institution_id
    where mine.user_id = (select auth.uid())
      and mine.status = 'active'
      and mine.role in ('rector','coordinador')
      and theirs.user_id = v2_user_profiles.user_id
      and theirs.status = 'active'
  )
);

drop policy if exists v2_profiles_insert_self on public.v2_user_profiles;
create policy v2_profiles_insert_self
on public.v2_user_profiles for insert to authenticated
with check (user_id = (select auth.uid()));

drop policy if exists v2_profiles_update_self on public.v2_user_profiles;
create policy v2_profiles_update_self
on public.v2_user_profiles for update to authenticated
using (user_id = (select auth.uid()))
with check (user_id = (select auth.uid()));

drop policy if exists v2_memberships_read_self_or_management on public.v2_institution_memberships;
create policy v2_memberships_read_self_or_management
on public.v2_institution_memberships for select to authenticated
using (
  user_id = (select auth.uid())
  or app_private.v2_is_platform_admin()
  or app_private.v2_has_institution_role(institution_id, array['rector','coordinador']::text[])
);

-- Membership changes are deliberately reserved for reviewed server-side RPCs.
-- There are no client INSERT/UPDATE/DELETE policies in this foundation migration.

drop policy if exists v2_audit_read_management on public.v2_audit_logs;
create policy v2_audit_read_management
on public.v2_audit_logs for select to authenticated
using (
  app_private.v2_is_platform_admin()
  or (
    institution_id is not null
    and app_private.v2_has_institution_role(institution_id, array['rector','coordinador']::text[])
  )
);

drop policy if exists v2_audit_insert_self on public.v2_audit_logs;
create policy v2_audit_insert_self
on public.v2_audit_logs for insert to authenticated
with check (
  actor_user_id = (select auth.uid())
  and (
    institution_id is null
    or app_private.v2_is_member(institution_id)
  )
);

commit;
