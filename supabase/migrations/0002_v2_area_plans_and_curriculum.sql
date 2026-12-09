-- AULA ICFES PROFESIONAL V2 — Entrega 2: Plan de Área y currículo
-- NO ejecutar en el proyecto legado. Requiere la migración 0001 y un proyecto V2 aislado.
begin;

create table if not exists public.v2_academic_years (
  id uuid primary key default gen_random_uuid(),
  institution_id uuid not null references public.v2_institutions(id) on delete cascade,
  label text not null check (length(trim(label)) between 4 and 30),
  starts_on date,
  ends_on date,
  status text not null default 'planning' check (status in ('planning','active','closed')),
  created_at timestamptz not null default now(),
  unique (institution_id, label),
  check (starts_on is null or ends_on is null or starts_on <= ends_on)
);

create table if not exists public.v2_grade_levels (
  id uuid primary key default gen_random_uuid(),
  institution_id uuid not null references public.v2_institutions(id) on delete cascade,
  code text not null check (length(trim(code)) between 1 and 20),
  name text not null check (length(trim(name)) between 1 and 80),
  sort_order integer not null default 0,
  active boolean not null default true,
  unique (institution_id, code),
  unique (id, institution_id)
);

create table if not exists public.v2_subjects (
  id uuid primary key default gen_random_uuid(),
  institution_id uuid not null references public.v2_institutions(id) on delete cascade,
  code text,
  name text not null check (length(trim(name)) between 2 and 100),
  area_name text,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (id, institution_id),
  unique (institution_id, name)
);

create table if not exists public.v2_academic_periods (
  id uuid primary key default gen_random_uuid(),
  institution_id uuid not null references public.v2_institutions(id) on delete cascade,
  academic_year_id uuid not null,
  name text not null check (length(trim(name)) between 2 and 40),
  period_number smallint not null check (period_number between 1 and 12),
  starts_on date,
  ends_on date,
  unique (academic_year_id, period_number),
  unique (id, institution_id),
  foreign key (academic_year_id, institution_id)
    references public.v2_academic_years(id, institution_id) on delete cascade,
  check (starts_on is null or ends_on is null or starts_on <= ends_on)
);

create table if not exists public.v2_teaching_assignments (
  id uuid primary key default gen_random_uuid(),
  institution_id uuid not null references public.v2_institutions(id) on delete cascade,
  teacher_user_id uuid not null references auth.users(id) on delete cascade,
  subject_id uuid not null,
  grade_level_id uuid not null,
  academic_year_id uuid not null,
  assigned_by uuid references auth.users(id),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (institution_id, teacher_user_id, subject_id, grade_level_id, academic_year_id),
  foreign key (subject_id, institution_id)
    references public.v2_subjects(id, institution_id) on delete cascade,
  foreign key (grade_level_id, institution_id)
    references public.v2_grade_levels(id, institution_id) on delete cascade,
  foreign key (academic_year_id, institution_id)
    references public.v2_academic_years(id, institution_id) on delete cascade
);

create table if not exists public.v2_area_plan_documents (
  id uuid primary key default gen_random_uuid(),
  institution_id uuid not null references public.v2_institutions(id) on delete cascade,
  subject_id uuid not null,
  grade_level_id uuid not null,
  academic_year_id uuid not null,
  version_number integer not null check (version_number > 0),
  original_filename text not null check (length(trim(original_filename)) between 1 and 255),
  mime_type text not null check (mime_type in (
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-excel'
  )),
  file_size_bytes bigint not null check (file_size_bytes between 1 and 20971520),
  storage_object_path text not null,
  checksum_sha256 text,
  processing_status text not null default 'uploaded'
    check (processing_status in ('uploaded','queued','extracted','needs_review','approved','rejected','failed')),
  uploaded_by uuid not null references auth.users(id),
  uploaded_at timestamptz not null default now(),
  reviewed_by uuid references auth.users(id),
  reviewed_at timestamptz,
  review_notes text,
  unique (id, institution_id),
  unique (institution_id, subject_id, grade_level_id, academic_year_id, version_number),
  foreign key (subject_id, institution_id)
    references public.v2_subjects(id, institution_id) on delete cascade,
  foreign key (grade_level_id, institution_id)
    references public.v2_grade_levels(id, institution_id) on delete cascade,
  foreign key (academic_year_id, institution_id)
    references public.v2_academic_years(id, institution_id) on delete cascade
);

create table if not exists public.v2_curriculum_items (
  id uuid primary key default gen_random_uuid(),
  institution_id uuid not null references public.v2_institutions(id) on delete cascade,
  subject_id uuid not null,
  grade_level_id uuid not null,
  academic_year_id uuid not null,
  period_id uuid,
  document_id uuid,
  item_type text not null check (item_type in (
    'topic','learning_objective','dba','standard','competency','evidence','learning_activity'
  )),
  title text not null check (length(trim(title)) between 2 and 240),
  description text,
  source_reference text,
  sequence_number integer not null default 0,
  approval_status text not null default 'draft'
    check (approval_status in ('draft','proposed_by_ai','in_review','approved','rejected')),
  created_by uuid not null references auth.users(id),
  approved_by uuid references auth.users(id),
  approved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (subject_id, institution_id)
    references public.v2_subjects(id, institution_id) on delete cascade,
  foreign key (grade_level_id, institution_id)
    references public.v2_grade_levels(id, institution_id) on delete cascade,
  foreign key (academic_year_id, institution_id)
    references public.v2_academic_years(id, institution_id) on delete cascade,
  foreign key (period_id, institution_id)
    references public.v2_academic_periods(id, institution_id) on delete set null,
  foreign key (document_id, institution_id)
    references public.v2_area_plan_documents(id, institution_id) on delete set null
);

create index if not exists v2_area_docs_scope_idx
  on public.v2_area_plan_documents(institution_id, subject_id, grade_level_id, academic_year_id, version_number desc);
create index if not exists v2_curriculum_scope_idx
  on public.v2_curriculum_items(institution_id, subject_id, grade_level_id, academic_year_id, period_id);
create index if not exists v2_teaching_assignments_teacher_idx
  on public.v2_teaching_assignments(institution_id, teacher_user_id, academic_year_id)
  where active;

create or replace function app_private.v2_can_manage_curriculum(
  _institution_id uuid,
  _subject_id uuid,
  _grade_level_id uuid,
  _academic_year_id uuid
)
returns boolean
language sql
stable
security definer
set search_path = pg_catalog, public
as $$
  select
    app_private.v2_is_platform_admin()
    or app_private.v2_has_institution_role(
      _institution_id, array['rector','coordinador']::text[]
    )
    or exists (
      select 1 from public.v2_teaching_assignments ta
      where ta.institution_id = _institution_id
        and ta.teacher_user_id = (select auth.uid())
        and ta.subject_id = _subject_id
        and ta.grade_level_id = _grade_level_id
        and ta.academic_year_id = _academic_year_id
        and ta.active
    );
$$;

revoke all on function app_private.v2_can_manage_curriculum(uuid,uuid,uuid,uuid) from public, anon;
grant execute on function app_private.v2_can_manage_curriculum(uuid,uuid,uuid,uuid) to authenticated;

alter table public.v2_academic_years enable row level security;
alter table public.v2_grade_levels enable row level security;
alter table public.v2_subjects enable row level security;
alter table public.v2_academic_periods enable row level security;
alter table public.v2_teaching_assignments enable row level security;
alter table public.v2_area_plan_documents enable row level security;
alter table public.v2_curriculum_items enable row level security;

grant select, insert, update, delete on public.v2_academic_years to authenticated;
grant select, insert, update, delete on public.v2_grade_levels to authenticated;
grant select, insert, update, delete on public.v2_subjects to authenticated;
grant select, insert, update, delete on public.v2_academic_periods to authenticated;
grant select, insert, update, delete on public.v2_teaching_assignments to authenticated;
grant select, insert, update, delete on public.v2_area_plan_documents to authenticated;
grant select, insert, update, delete on public.v2_curriculum_items to authenticated;

-- Institutional leaders can manage academic structure. Other active members can read it.
create policy v2_academic_years_read on public.v2_academic_years
for select to authenticated using (app_private.v2_is_member(institution_id) or app_private.v2_is_platform_admin());
create policy v2_academic_years_manage on public.v2_academic_years
for all to authenticated
using (app_private.v2_has_institution_role(institution_id,array['rector','coordinador']::text[]) or app_private.v2_is_platform_admin())
with check (app_private.v2_has_institution_role(institution_id,array['rector','coordinador']::text[]) or app_private.v2_is_platform_admin());

create policy v2_grade_levels_read on public.v2_grade_levels
for select to authenticated using (app_private.v2_is_member(institution_id) or app_private.v2_is_platform_admin());
create policy v2_grade_levels_manage on public.v2_grade_levels
for all to authenticated
using (app_private.v2_has_institution_role(institution_id,array['rector','coordinador']::text[]) or app_private.v2_is_platform_admin())
with check (app_private.v2_has_institution_role(institution_id,array['rector','coordinador']::text[]) or app_private.v2_is_platform_admin());

create policy v2_subjects_read on public.v2_subjects
for select to authenticated using (app_private.v2_is_member(institution_id) or app_private.v2_is_platform_admin());
create policy v2_subjects_manage on public.v2_subjects
for all to authenticated
using (app_private.v2_has_institution_role(institution_id,array['rector','coordinador']::text[]) or app_private.v2_is_platform_admin())
with check (app_private.v2_has_institution_role(institution_id,array['rector','coordinador']::text[]) or app_private.v2_is_platform_admin());

create policy v2_academic_periods_read on public.v2_academic_periods
for select to authenticated using (app_private.v2_is_member(institution_id) or app_private.v2_is_platform_admin());
create policy v2_academic_periods_manage on public.v2_academic_periods
for all to authenticated
using (app_private.v2_has_institution_role(institution_id,array['rector','coordinador']::text[]) or app_private.v2_is_platform_admin())
with check (app_private.v2_has_institution_role(institution_id,array['rector','coordinador']::text[]) or app_private.v2_is_platform_admin());

create policy v2_teaching_assignments_read on public.v2_teaching_assignments
for select to authenticated using (
  teacher_user_id = (select auth.uid())
  or app_private.v2_has_institution_role(institution_id,array['rector','coordinador']::text[])
  or app_private.v2_is_platform_admin()
);
create policy v2_teaching_assignments_manage on public.v2_teaching_assignments
for all to authenticated
using (app_private.v2_has_institution_role(institution_id,array['rector','coordinador']::text[]) or app_private.v2_is_platform_admin())
with check (app_private.v2_has_institution_role(institution_id,array['rector','coordinador']::text[]) or app_private.v2_is_platform_admin());

create policy v2_area_documents_read on public.v2_area_plan_documents
for select to authenticated using (
  app_private.v2_is_platform_admin()
  or app_private.v2_has_institution_role(institution_id,array['rector','coordinador']::text[])
  or app_private.v2_can_manage_curriculum(institution_id,subject_id,grade_level_id,academic_year_id)
);
create policy v2_area_documents_insert on public.v2_area_plan_documents
for insert to authenticated with check (
  uploaded_by = (select auth.uid())
  and app_private.v2_can_manage_curriculum(institution_id,subject_id,grade_level_id,academic_year_id)
);
create policy v2_area_documents_update on public.v2_area_plan_documents
for update to authenticated
using (app_private.v2_can_manage_curriculum(institution_id,subject_id,grade_level_id,academic_year_id))
with check (app_private.v2_can_manage_curriculum(institution_id,subject_id,grade_level_id,academic_year_id));

create policy v2_curriculum_read on public.v2_curriculum_items
for select to authenticated using (
  app_private.v2_is_platform_admin()
  or app_private.v2_is_member(institution_id)
);
create policy v2_curriculum_insert on public.v2_curriculum_items
for insert to authenticated with check (
  created_by = (select auth.uid())
  and app_private.v2_can_manage_curriculum(institution_id,subject_id,grade_level_id,academic_year_id)
);
create policy v2_curriculum_update on public.v2_curriculum_items
for update to authenticated
using (app_private.v2_can_manage_curriculum(institution_id,subject_id,grade_level_id,academic_year_id))
with check (app_private.v2_can_manage_curriculum(institution_id,subject_id,grade_level_id,academic_year_id));
create policy v2_curriculum_delete on public.v2_curriculum_items
for delete to authenticated
using (app_private.v2_has_institution_role(institution_id,array['rector','coordinador']::text[]) or app_private.v2_is_platform_admin());

commit;
