-- ============================================================================
--  SAMOT Launcher — Migration v28: порядок новостей (drag & drop в админке)
--  Добавляет колонку news.sort: ручное упорядочивание новостей на Главной
--  и в карусели «Главной». sort asc, затем published_at desc.
--  Применить в SQL Editor текущего Supabase проекта (или Management API).
-- ============================================================================

alter table public.news add column if not exists sort int not null default 1000;
