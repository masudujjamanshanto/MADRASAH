-- MADRASAH secure multi-tenant database foundation
-- Run in Supabase SQL Editor on a new project. Review before production use.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  phone text,
  created_at timestamptz not null default now()
);

create table if not exists public.institutions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  institution_type text not null default 'mixed'
    check (institution_type in ('qawmi','alia','hifz','nurani','maktab','residential','mixed','other')),
  preferred_language text not null default 'bn' check (preferred_language in ('bn','en')),
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now()
);

create table if not exists public.institution_memberships (
  institution_id uuid not null references public.institutions(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('owner','admin','teacher','accountant','staff','guardian')),
  created_at timestamptz not null default now(),
  primary key (institution_id, user_id)
);

create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  institution_id uuid not null references public.institutions(id) on delete cascade,
  student_code text not null,
  full_name text not null,
  department text,
  guardian_name text,
  guardian_phone text,
  status text not null default 'active' check (status in ('active','inactive','graduated','transferred')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (institution_id, student_code)
);

create table if not exists public.teachers (
  id uuid primary key default gen_random_uuid(),
  institution_id uuid not null references public.institutions(id) on delete cascade,
  full_name text not null,
  subject text,
  phone text,
  status text not null default 'active' check (status in ('active','inactive')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.attendance (
  id uuid primary key default gen_random_uuid(),
  institution_id uuid not null references public.institutions(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  attendance_date date not null,
  status text not null check (status in ('present','absent','leave')),
  marked_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  unique (student_id, attendance_date)
);

create index if not exists memberships_user_idx on public.institution_memberships(user_id);
create index if not exists students_institution_idx on public.students(institution_id);
create index if not exists teachers_institution_idx on public.teachers(institution_id);
create index if not exists attendance_institution_date_idx on public.attendance(institution_id, attendance_date);

create or replace function public.is_institution_member(target_institution uuid)
returns boolean
language sql stable security definer
set search_path = public
as $$
  select exists (
    select 1 from public.institution_memberships m
    where m.institution_id = target_institution and m.user_id = auth.uid()
  );
$$;

create or replace function public.has_institution_role(target_institution uuid, allowed_roles text[])
returns boolean
language sql stable security definer
set search_path = public
as $$
  select exists (
    select 1 from public.institution_memberships m
    where m.institution_id = target_institution
      and m.user_id = auth.uid()
      and m.role = any(allowed_roles)
  );
$$;

alter table public.profiles enable row level security;
alter table public.institutions enable row level security;
alter table public.institution_memberships enable row level security;
alter table public.students enable row level security;
alter table public.teachers enable row level security;
alter table public.attendance enable row level security;

drop policy if exists "profile read self" on public.profiles;
create policy "profile read self" on public.profiles for select to authenticated using (id = auth.uid());
drop policy if exists "profile update self" on public.profiles;
create policy "profile update self" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
drop policy if exists "profile create self" on public.profiles;
create policy "profile create self" on public.profiles for insert to authenticated with check (id = auth.uid());

drop policy if exists "institution members can read institution" on public.institutions;
create policy "institution members can read institution" on public.institutions for select to authenticated using (public.is_institution_member(id));
drop policy if exists "authenticated can create institution" on public.institutions;
create policy "authenticated can create institution" on public.institutions for insert to authenticated with check (created_by = auth.uid());
drop policy if exists "admins update institution" on public.institutions;
create policy "admins update institution" on public.institutions for update to authenticated using (public.has_institution_role(id, array['owner','admin'])) with check (public.has_institution_role(id, array['owner','admin']));

drop policy if exists "members read memberships" on public.institution_memberships;
create policy "members read memberships" on public.institution_memberships for select to authenticated using (public.is_institution_member(institution_id));
drop policy if exists "owners admins manage memberships" on public.institution_memberships;
create policy "owners admins manage memberships" on public.institution_memberships for all to authenticated
using (public.has_institution_role(institution_id, array['owner','admin']))
with check (public.has_institution_role(institution_id, array['owner','admin']));

drop policy if exists "members read students" on public.students;
create policy "members read students" on public.students for select to authenticated using (public.is_institution_member(institution_id));
drop policy if exists "staff manage students" on public.students;
create policy "staff manage students" on public.students for all to authenticated
using (public.has_institution_role(institution_id, array['owner','admin','teacher','staff']))
with check (public.has_institution_role(institution_id, array['owner','admin','teacher','staff']));

drop policy if exists "members read teachers" on public.teachers;
create policy "members read teachers" on public.teachers for select to authenticated using (public.is_institution_member(institution_id));
drop policy if exists "admins manage teachers" on public.teachers;
create policy "admins manage teachers" on public.teachers for all to authenticated
using (public.has_institution_role(institution_id, array['owner','admin']))
with check (public.has_institution_role(institution_id, array['owner','admin']));

drop policy if exists "members read attendance" on public.attendance;
create policy "members read attendance" on public.attendance for select to authenticated using (public.is_institution_member(institution_id));
drop policy if exists "staff manage attendance" on public.attendance;
create policy "staff manage attendance" on public.attendance for all to authenticated
using (public.has_institution_role(institution_id, array['owner','admin','teacher','staff']))
with check (
  public.has_institution_role(institution_id, array['owner','admin','teacher','staff'])
  and exists (
    select 1 from public.students s
    where s.id = student_id and s.institution_id = attendance.institution_id
  )
);


-- Automatically make the creator the first owner of a new institution.
create or replace function public.add_institution_creator_as_owner()
returns trigger
language plpgsql security definer
set search_path = public
as $
begin
  insert into public.institution_memberships (institution_id, user_id, role)
  values (new.id, new.created_by, 'owner')
  on conflict (institution_id, user_id) do nothing;
  return new;
end;
$;

drop trigger if exists institution_creator_owner on public.institutions;
create trigger institution_creator_owner
after insert on public.institutions
for each row execute function public.add_institution_creator_as_owner();

-- Do not expose service_role keys in browser code. RLS is mandatory for client access.
