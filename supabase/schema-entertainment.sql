-- ===========================================================================
-- WCG ENTERTAINMENT
-- Access codes, artist applications, talent and project records.
--
-- SECURITY MODEL — READ THIS BEFORE EDITING
-- ---------------------------------------------------------------------------
-- Unlike the OS tables in schema.sql, these tables deliberately have RLS
-- ENABLED WITH NO POLICIES. In Postgres that means the anon and authenticated
-- roles get ZERO access. Only the Supabase service role (which bypasses RLS)
-- can read or write them.
--
-- The service role key must never reach the browser. It is used exclusively by
-- the serverless functions in /api/entertainment/*. If you add a permissive
-- "allow all" policy here to make something work from the client, you have
-- published every artist's private application and defeated the access gate.
--
-- Access codes are stored as salted SHA-256 hashes. The plaintext code exists
-- only in the invitation sent to the artist. Nothing in this schema, and
-- nothing returned by the API, can reconstruct a valid code.
-- ===========================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Access codes
-- ---------------------------------------------------------------------------
create table if not exists ent_access_codes (
  id text primary key,
  -- Human-readable identifier for the admin table, e.g. "Invite 001".
  -- Never the code itself.
  label text not null,
  -- sha256(pepper || normalized_code). Unique so lookup is a single indexed
  -- probe and no prefix matching is possible.
  code_hash text not null unique,
  -- active | revoked | expired | exhausted
  status text not null default 'active',
  artist_name text,
  notes text,
  created_at timestamptz default now(),
  expires_at timestamptz,
  use_count integer not null default 0,
  max_uses integer not null default 1,
  last_used_at timestamptz
);

create index if not exists ent_access_codes_status_idx on ent_access_codes (status);

-- ---------------------------------------------------------------------------
-- Access attempts — authoritative rate limiting and audit trail.
-- Serverless instances are ephemeral, so in-memory counters are best-effort
-- only. This table is the source of truth for lockouts.
-- ---------------------------------------------------------------------------
create table if not exists ent_access_attempts (
  id bigserial primary key,
  -- sha256(pepper || ip). We rate limit without storing raw addresses.
  ip_hash text not null,
  -- granted | denied | throttled
  outcome text not null,
  code_id text references ent_access_codes (id) on delete set null,
  created_at timestamptz default now()
);

create index if not exists ent_access_attempts_ip_time_idx
  on ent_access_attempts (ip_hash, created_at desc);

-- ---------------------------------------------------------------------------
-- Artist applications
--
-- Answers are stored as jsonb keyed by intake question id rather than one
-- column per question. The intake has ~80 questions across 18 chapters and is
-- expected to change; a column-per-question schema would require a migration
-- every time a question is reworded.
-- ---------------------------------------------------------------------------
create table if not exists ent_artist_applications (
  id text primary key,
  access_code_id text references ent_access_codes (id) on delete set null,
  artist_name text not null default '',
  legal_name text not null default '',
  location text not null default '',
  email text not null default '',
  -- Keyed by IntakeQuestion.id from src/content/entertainment/intake.ts
  answers jsonb not null default '{}',
  -- Array of { id, label, path, sizeLabel, contentType, uploadedAt }
  uploaded_assets jsonb not null default '[]',
  case_study_consent boolean not null default false,
  -- INVITED | IN_PROGRESS | SUBMITTED | REVIEWING | ACCEPTED | DECLINED | ACTIVE | COMPLETED
  status text not null default 'IN_PROGRESS',
  current_chapter integer not null default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  submitted_at timestamptz,
  reviewed_at timestamptz,
  internal_notes text
);

create index if not exists ent_artist_applications_status_idx
  on ent_artist_applications (status);
create index if not exists ent_artist_applications_code_idx
  on ent_artist_applications (access_code_id);

-- ---------------------------------------------------------------------------
-- Talent — the future Entertainment CRM root.
-- Not used by the public site yet; created so the roster, projects, and
-- releases can grow into a real system without restructuring.
-- ---------------------------------------------------------------------------
create table if not exists ent_talent (
  id text primary key,
  name text not null,
  -- artist | creator | producer | model | director | photographer | writer
  talent_type text not null default 'artist',
  -- prospect | pilot | developing | active | paused | former
  relationship_status text not null default 'prospect',
  application_id text references ent_artist_applications (id) on delete set null,
  location text default '',
  links jsonb not null default '[]',
  tags text[] default '{}',
  internal_notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ---------------------------------------------------------------------------
-- Projects — entertainment work attached to talent.
-- ---------------------------------------------------------------------------
create table if not exists ent_projects (
  id text primary key,
  name text not null,
  talent_id text references ent_talent (id) on delete set null,
  -- Matches EntertainmentVertical.id, e.g. 'artist-services'
  vertical_id text,
  -- active | pilot | developing | future | complete | cancelled
  status text not null default 'active',
  summary text default '',
  -- Set true only with written consent from the artist.
  publish_as_case_study boolean not null default false,
  case_study_slug text,
  started_at timestamptz default now(),
  completed_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists ent_projects_talent_idx on ent_projects (talent_id);

-- ---------------------------------------------------------------------------
-- RLS: enabled, no policies. Service role only. See the header comment.
-- ---------------------------------------------------------------------------
alter table ent_access_codes enable row level security;
alter table ent_access_attempts enable row level security;
alter table ent_artist_applications enable row level security;
alter table ent_talent enable row level security;
alter table ent_projects enable row level security;

-- Belt and braces: explicitly revoke from the client-facing roles so a future
-- `grant all on all tables` migration cannot silently open these up.
revoke all on ent_access_codes from anon, authenticated;
revoke all on ent_access_attempts from anon, authenticated;
revoke all on ent_artist_applications from anon, authenticated;
revoke all on ent_talent from anon, authenticated;
revoke all on ent_projects from anon, authenticated;

-- ---------------------------------------------------------------------------
-- Private storage bucket for artist reference uploads.
--
-- public = false. No storage policies are created for anon, so the browser
-- cannot list, read, or write this bucket directly. Uploads happen through a
-- short-lived signed upload URL minted by /api/entertainment/upload using the
-- service role. Reads happen through signed download URLs in the admin panel.
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'entertainment-intake',
  'entertainment-intake',
  false,
  26214400, -- 25 MB
  array[
    'image/jpeg','image/png','image/gif','image/webp','image/heic','image/avif',
    'application/pdf',
    'audio/mpeg','audio/wav','audio/mp4','audio/aac','audio/ogg','audio/flac',
    'video/mp4','video/webm','video/quicktime'
  ]
)
on conflict (id) do update set
  public = false,
  file_size_limit = 26214400,
  allowed_mime_types = excluded.allowed_mime_types;

-- Remove any previously created permissive policies on this bucket.
drop policy if exists "Allow uploads to entertainment-intake" on storage.objects;
drop policy if exists "Allow public read entertainment-intake" on storage.objects;
