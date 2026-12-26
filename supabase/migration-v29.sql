-- ============================================================
--  SAMOT Launcher — Migration v29: попроектная аналитика
--  1) project_events — события игроков по проектам
--  2) log_project_event — запись события из лаунчера
--  3) analytics_project_range — сводка по проекту (member/super)
--  4) analytics_project_daily —daily-ряд для графика (member/super)
--  5) обновление analytics_overview_range / analytics_launch_log
--     (корректные «запуски» + маркетинговые метрики для super)
--  Применить в Supabase Dashboard → SQL Editor.
-- ============================================================

-- 1) События --------------------------------------------------
create table if not exists public.project_events (
  id          bigint generated always as identity primary key,
  project_id  bigint not null references public.projects(id) on delete cascade,
  user_id     uuid   not null references auth.users(id) on delete cascade,
  event_type  text   not null check (event_type in (
                'view', 'launch', 'download', 'update', 'home_cta', 'download_start'
              )),
  created_at  timestamptz not null default now()
);
create index if not exists project_events_project_time on public.project_events (project_id, created_at desc);
create index if not exists project_events_user_time on public.project_events (user_id, created_at desc);
create index if not exists project_events_type_time on public.project_events (event_type, created_at desc);

alter table public.project_events enable row level security;
drop policy if exists events_read_member on public.project_events;
create policy events_read_member on public.project_events for select
  using (public.is_member(project_id));
drop policy if exists events_insert_auth on public.project_events;
create policy events_insert_auth on public.project_events for insert
  with check (auth.uid() = user_id and exists (select 1 from public.projects p where p.id = project_id and p.is_hidden = false));

grant select on public.project_events to authenticated;
grant insert on public.project_events to authenticated;

-- 2) Запись события (вызывается лаунчером) --------------------
create or replace function public.log_project_event(
  p_project_id bigint,
  p_event_type text
) returns void
language plpgsql security definer set search_path = public as
$$
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  if p_event_type not in ('view', 'launch', 'download', 'update', 'home_cta', 'download_start') then
    raise exception 'unknown event type';
  end if;
  if not exists (select 1 from public.projects where id = p_project_id and is_hidden = false) then
    raise exception 'project unavailable';
  end if;
  insert into public.project_events (project_id, user_id, event_type)
  values (p_project_id, auth.uid(), p_event_type);
end $$;
revoke all on function public.log_project_event(bigint, text) from public;
grant execute on function public.log_project_event(bigint, text) to authenticated;

-- 3) Сводка по проекту (member или super) ---------------------
create or replace function public.analytics_project_range(
  p_project_id bigint,
  period_days int default 30
) returns jsonb
language plpgsql security definer stable set search_path = public as
$$
declare
  result jsonb;
  d interval;
begin
  if not public.is_member(p_project_id) then
    raise exception 'Only project member or super admin';
  end if;
  d := make_interval(days => greatest(coalesce(period_days, 30), 1));

  select jsonb_build_object(
    'project_id', p.id,
    'project_name', p.name,
    'period_days', greatest(coalesce(period_days, 30), 1),
    'approved', p.approved,
    'is_hidden', p.is_hidden,
    'game_version', (select value from public.settings s where s.project_id = p.id and s.key = 'game_version' limit 1),
    'download_available', (select value from public.settings s where s.project_id = p.id and s.key = 'download_available' limit 1),
    'total_players', (select count(distinct user_id) from public.project_events where project_id = p.id),
    'active_players', (select count(distinct user_id) from public.project_events where project_id = p.id and created_at >= now() - d),
    'new_players', (
      select count(*) from (
        select distinct e.user_id from public.project_events e
        join auth.users u on u.id = e.user_id
        where e.project_id = p.id and u.created_at >= now() - d
      ) t
    ),
    'returning_players', (
      select count(*) from (
        select distinct e.user_id from public.project_events e
        where e.project_id = p.id and e.created_at >= now() - d
          and exists (select 1 from public.project_events x
                      where x.project_id = p.id and x.user_id = e.user_id and x.created_at < now() - d)
      ) t
    ),
    'views', (select count(*) from public.project_events where project_id = p.id and event_type = 'view' and created_at >= now() - d),
    'launches', (select count(*) from public.project_events where project_id = p.id and event_type = 'launch' and created_at >= now() - d),
    'downloads', (select count(*) from public.project_events where project_id = p.id and event_type in ('download','update') and created_at >= now() - d),
    'home_cta', (select count(*) from public.project_events where project_id = p.id and event_type = 'home_cta' and created_at >= now() - d),
    'total_launches', (select count(*) from public.project_events where project_id = p.id and event_type = 'launch'),
    'total_downloads', (select count(*) from public.project_events where project_id = p.id and event_type in ('download','update')),
    'news_period', (select count(*) from public.news where project_id = p.id and published_at >= now() - d),
    'news_total', (select count(*) from public.news where project_id = p.id),
    'news_active', (select count(*) from public.news where project_id = p.id and active = true),
    'team_members', (select count(*) from public.project_members where project_id = p.id)
  ) into result
  from public.projects p
  where p.id = p_project_id;

  return result;
end $$;
revoke all on function public.analytics_project_range(bigint, int) from public;
grant execute on function public.analytics_project_range(bigint, int) to authenticated;

-- 4) Дневной ряд по проекту для графика -----------------------
create or replace function public.analytics_project_daily(
  p_project_id bigint,
  period_days int default 30
) returns table (day date, players bigint, launches bigint, downloads bigint, views bigint)
language sql security definer stable set search_path = public as
$$
  select (now()::date - d.i) as day,
    (select count(distinct e.user_id) from public.project_events e
      where e.project_id = p_project_id and e.created_at::date = (now()::date - d.i)) as players,
    (select count(*) from public.project_events e
      where e.project_id = p_project_id and e.created_at::date = (now()::date - d.i)
        and e.event_type = 'launch') as launches,
    (select count(*) from public.project_events e
      where e.project_id = p_project_id and e.created_at::date = (now()::date - d.i)
        and e.event_type in ('download','update')) as downloads,
    (select count(*) from public.project_events e
      where e.project_id = p_project_id and e.created_at::date = (now()::date - d.i)
        and e.event_type = 'view') as views
  from generate_series(0, greatest(coalesce(period_days, 30), 1) - 1) as d(i)
  where public.is_member(p_project_id)
  order by day asc;
$$;
revoke all on function public.analytics_project_daily(bigint, int) from public;
grant execute on function public.analytics_project_daily(bigint, int) to authenticated;

-- 5) Исправление общей аналитики (super) ---------------------
-- Раньше 'launches' считался как сумма строк user_devices по user_id,
-- что было числом устройств, а не запусков. Теперь — реальные запуски
-- из project_events, плюс маркетинговые показатели.
drop function if exists public.analytics_overview_range(int);
create or replace function public.analytics_overview_range(period_days int default 30)
returns jsonb language plpgsql security definer stable set search_path = public as
$$
declare result jsonb; d interval;
begin
  if not public.is_super() then raise exception 'Only super admin'; end if;
  d := make_interval(days => greatest(period_days, 1));
  select jsonb_build_object(
    'period_days', period_days,
    'new_users', (select count(*) from auth.users where created_at >= now() - d),
    'active_devices', (select count(*) from public.user_devices where last_seen >= now() - d),
    'new_bans', (select count(*) from public.bans where created_at >= now() - d),
    'news_published', (select count(*) from public.news where published_at >= now() - d),
    'launches', (select count(*) from public.project_events where event_type = 'launch' and created_at >= now() - d),
    'downloads', (select count(*) from public.project_events where event_type in ('download','update') and created_at >= now() - d),
    'views', (select count(*) from public.project_events where event_type = 'view' and created_at >= now() - d),
    'home_cta', (select count(*) from public.project_events where event_type = 'home_cta' and created_at >= now() - d),
    'active_players', (select count(distinct user_id) from public.project_events where created_at >= now() - d),
    'total_users', (select count(*) from auth.users),
    'total_devices', (select count(*) from public.user_devices),
    'total_bans', (select count(*) from public.bans),
    'active_bans', (select count(*) from public.bans where banned_until > now()),
    'projects', (select count(*) from public.projects),
    'projects_approved', (select count(*) from public.projects where approved = true and is_hidden = false),
    'news_total', (select count(*) from public.news)
  ) into result;
  return result;
end $$;
revoke all on function public.analytics_overview_range(int) from public;
grant execute on function public.analytics_overview_range(int) to authenticated;

-- График суточных запусков и активных устройств (14 дней)
drop function if exists public.analytics_launch_log();
create or replace function public.analytics_launch_log()
returns table (day date, devices bigint, launches bigint, downloads bigint)
language sql security definer stable set search_path = public as
$$
  select (now()::date - d.i) as day,
    (select count(distinct device_id) from public.user_devices
      where last_seen::date = (now()::date - d.i)) as devices,
    (select count(*) from public.project_events
      where created_at::date = (now()::date - d.i) and event_type = 'launch') as launches,
    (select count(*) from public.project_events
      where created_at::date = (now()::date - d.i) and event_type in ('download','update')) as downloads
  from generate_series(0, 13) as d(i)
  where public.is_super()
  order by day asc;
$$;
revoke all on function public.analytics_launch_log() from public;
grant execute on function public.analytics_launch_log() to authenticated;
