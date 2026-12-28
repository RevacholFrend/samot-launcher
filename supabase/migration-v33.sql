-- v33: multilingual featured slides and project settings
alter table public.featured_slides add column if not exists translations jsonb not null default '{}'::jsonb;
alter table public.settings add column if not exists translations jsonb not null default '{}'::jsonb;
