-- ============================================================
--  SAMOT Launcher — Migration v31: security + maintenance
--  1) Tighten projects_read_all RLS (hide unapproved/hidden from non-members)
--  2) Telemetry cleanup function for old project_events
--  Idempotent. Apply after v30.
-- ============================================================

-- 1) RLS: не отдаём неопубликованные/скрытые проекты всем подряд
--    (каталог использует RPC, но прямой select() раньше видел всё).
drop policy if exists projects_read_all on public.projects;
create policy projects_read_all on public.projects
for select using (
  (is_hidden = false and coalesce(approved, true) = true)
  or public.is_member(id)
);

-- 2) Очистка старой телеметрии (можно вызывать вручную/из админки)
create or replace function public.cleanup_project_events(p_days int default 180)
returns bigint
language plpgsql security definer set search_path = public as
$$
declare
  v_deleted bigint := 0;
begin
  if not public.is_super() then raise exception 'forbidden'; end if;
  delete from public.project_events
  where created_at < now() - make_interval(days => greatest(coalesce(p_days, 180), 30));
  get diagnostics v_deleted = row_count;
  return v_deleted;
end $$;
revoke all on function public.cleanup_project_events(int) from public;
grant execute on function public.cleanup_project_events(int) to authenticated;
