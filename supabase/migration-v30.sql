-- ============================================================
--  SAMOT Launcher — Migration v30: библиотека пользователя и магазин
--  1) user_library — проекты, добавленные игроком на аккаунт
--  2) add_my_project / remove_my_project — безопасное управление
--  3) list_store_projects — витрина всех опубликованных проектов
--     с поиском, сортировкой и счётчиками популярности
--  Применить в Supabase Dashboard → SQL Editor (после v29).
-- ============================================================

-- 1) Библиотека ----------------------------------------------
create table if not exists public.user_library (
  user_id    uuid   not null references auth.users(id) on delete cascade,
  project_id bigint not null references public.projects(id) on delete cascade,
  added_at   timestamptz not null default now(),
  primary key (user_id, project_id)
);
create index if not exists user_library_project on public.user_library (project_id);

alter table public.user_library enable row level security;
drop policy if exists library_select_own on public.user_library;
create policy library_select_own on public.user_library for select using (auth.uid() = user_id);
drop policy if exists library_insert_own on public.user_library;
create policy library_insert_own on public.user_library for insert with check (auth.uid() = user_id);
drop policy if exists library_delete_own on public.user_library;
create policy library_delete_own on public.user_library for delete using (auth.uid() = user_id);

grant select, insert, delete on public.user_library to authenticated;

-- 2) Добавление / удаление проекта ---------------------------
create or replace function public.add_my_project(p_project_id bigint)
returns void language plpgsql security definer set search_path = public as
$$
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  if not exists (
    select 1 from public.projects
    where id = p_project_id and is_hidden = false and coalesce(approved, true) = true
  ) then raise exception 'project unavailable'; end if;
  insert into public.user_library (user_id, project_id)
  values (auth.uid(), p_project_id)
  on conflict (user_id, project_id) do nothing;
  insert into public.project_events (project_id, user_id, event_type)
  values (p_project_id, auth.uid(), 'view');
end $$;
revoke all on function public.add_my_project(bigint) from public;
grant execute on function public.add_my_project(bigint) to authenticated;

create or replace function public.remove_my_project(p_project_id bigint)
returns void language plpgsql security definer set search_path = public as
$$
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  delete from public.user_library where user_id = auth.uid() and project_id = p_project_id;
end $$;
revoke all on function public.remove_my_project(bigint) from public;
grant execute on function public.remove_my_project(bigint) to authenticated;

-- 3) Витрина магазина ---------------------------------------
-- p_sort: 'popular' | 'new' | 'name' | 'launches'
-- Возвращает только опубликованные и не скрытые проекты + флаг in_library.
create or replace function public.list_store_projects(
  p_sort text default 'popular',
  p_search text default ''
) returns table (
  id bigint,
  name text,
  slug text,
  tagline text,
  logo text,
  color text,
  created_at timestamptz,
  in_library boolean,
  downloads bigint,
  launches bigint,
  players bigint,
  popularity bigint
)
language sql security definer stable set search_path = public as
$$
  select p.id, p.name, p.slug, coalesce(p.tagline, ''), coalesce(p.logo, '🎮'),
         coalesce(p.color, '#7c5cff'), p.created_at,
         exists (select 1 from public.user_library ul
                 where ul.project_id = p.id and ul.user_id = auth.uid()) as in_library,
         coalesce((select count(*) from public.project_events e
                   where e.project_id = p.id and e.event_type in ('download','update')), 0) as downloads,
         coalesce((select count(*) from public.project_events e
                   where e.project_id = p.id and e.event_type = 'launch'), 0) as launches,
         coalesce((select count(distinct e.user_id) from public.project_events e
                   where e.project_id = p.id), 0) as players,
         coalesce((select count(*) from public.project_events e
                   where e.project_id = p.id), 0) as popularity
  from public.projects p
  where p.is_hidden = false and coalesce(p.approved, true) = true
    and (coalesce(p_search, '') = ''
         or lower(p.name) like '%' || lower(p_search) || '%'
         or lower(coalesce(p.tagline, '')) like '%' || lower(p_search) || '%'
         or lower(p.slug) like '%' || lower(p_search) || '%')
  order by
    case when coalesce(p_sort, 'popular') = 'name' then lower(p.name) end asc nulls last,
    case when coalesce(p_sort, 'popular') = 'new' then p.created_at end desc nulls last,
    case when coalesce(p_sort, 'popular') = 'launches' then
      (select count(*) from public.project_events e where e.project_id = p.id and e.event_type = 'launch') end desc nulls last,
    case when coalesce(p_sort, 'popular') not in ('name','new','launches') then
      (select count(*) from public.project_events e where e.project_id = p.id) end desc nulls last,
    p.id asc;
$$;
revoke all on function public.list_store_projects(text, text) from public;
grant execute on function public.list_store_projects(text, text) to authenticated, anon;
