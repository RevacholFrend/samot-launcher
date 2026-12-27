-- v32: multilingual news (JSONB translations)
alter table public.news add column if not exists translations jsonb not null default '{}'::jsonb;
