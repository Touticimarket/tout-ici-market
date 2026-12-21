-- PROPOSITION de schéma pour les passerelles, NON appliquée à Supabase.
-- D'abord contrôler les tables du site ; puis créer via migration approuvée.
-- Toute donnée importée reste hors ligne jusqu'à une validation explicite.
create table if not exists public.feed_sources (
  id uuid primary key default gen_random_uuid(),
  source_key text not null unique check (source_key ~ '^[a-z0-9_-]{3,80}$'),
  company_name text not null,
  vertical text not null check (vertical in ('automobile','immobilier')),
  provider text not null default 'generic',
  enabled boolean not null default false,
  approved_at timestamptz,
  created_at timestamptz not null default now()
);
create table if not exists public.feed_import_runs (
  id uuid primary key default gen_random_uuid(),
  source_id uuid not null references public.feed_sources(id) on delete cascade,
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  received integer not null default 0,
  accepted integer not null default 0,
  rejected integer not null default 0,
  status text not null default 'preview' check (status in ('preview','staged','failed')),
  errors jsonb not null default '[]'::jsonb
);
create table if not exists public.feed_staging_listings (
  id uuid primary key default gen_random_uuid(),
  source_id uuid not null references public.feed_sources(id) on delete cascade,
  external_id text not null,
  vertical text not null check (vertical in ('automobile','immobilier')),
  normalized jsonb not null,
  external_status text not null check (external_status in ('active','removed')),
  review_status text not null default 'pending' check (review_status in ('pending','approved','rejected')),
  first_seen_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  unique(source_id,external_id)
);
create index if not exists feed_staging_review_idx on public.feed_staging_listings(review_status,vertical);
alter table public.feed_sources enable row level security;
alter table public.feed_import_runs enable row level security;
alter table public.feed_staging_listings enable row level security;
-- Pas de policy publique : ni lecture ni modification directe depuis le navigateur.
revoke all on public.feed_sources,public.feed_import_runs,public.feed_staging_listings from anon,authenticated;
-- Les partenaires s'authentifieront uniquement dans un backend dédié et leur accès sera limité à leur propre source.
