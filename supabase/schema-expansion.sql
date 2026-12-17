-- WCG OS Enterprise Expansion - Schema Extension
-- Run after schema.sql. Adds tables for 13-system architecture.

-- ═══════════════════════════════════════════════════════════════
-- 1. IDEA MANAGEMENT SYSTEM (Notion + VC level)
-- ═══════════════════════════════════════════════════════════════
create table if not exists ideas_v2 (
  id text primary key,
  title text not null,
  description text default '',
  why_matters text default '',
  category text not null,
  tags text[] default '{}',
  author_id text not null,
  owner_id text,
  stage text not null default 'raw', -- raw, reviewed, validated, funded, in_progress, killed
  roi_score decimal default 0,
  effort_score decimal default 0,
  risk_score decimal default 0,
  brand_fit_score decimal default 0,
  total_score decimal default 0,
  votes int default 0,
  comments int default 0,
  project_id text, -- converted to project
  brand_id text,
  revenue_projection decimal default 0,
  market_validation_status text default 'pending',
  competitor_notes text default '',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ═══════════════════════════════════════════════════════════════
-- 2. CREATIVE DECISION SYSTEM
-- ═══════════════════════════════════════════════════════════════
create table if not exists creative_briefs (
  id text primary key,
  title text not null,
  brand_id text not null,
  objective text default '',
  target_audience text default '',
  key_message text default '',
  visual_direction text default '',
  platform text default '',
  deadline text not null,
  status text not null default 'draft',
  brand_fit_score decimal default 0,
  viral_probability decimal default 0,
  approval_status text default 'pending',
  created_by text not null,
  created_at timestamptz default now()
);

create table if not exists creative_concepts (
  id text primary key,
  brief_id text not null references creative_briefs(id),
  name text not null,
  description text default '',
  version int default 1,
  a_b_variant text default 'A',
  performance_data jsonb default '{}',
  status text default 'draft',
  created_at timestamptz default now()
);

-- ═══════════════════════════════════════════════════════════════
-- 3. BRAND IDENTITY SYSTEM
-- ═══════════════════════════════════════════════════════════════
create table if not exists brand_dna (
  id text primary key,
  brand_id text not null unique,
  mission text default '',
  vision text default '',
  values text[] default '{}',
  tone text default '',
  voice_guidelines text default '',
  color_primary text default '',
  color_secondary text default '',
  color_accent text default '',
  gradient_rules text default '',
  typography_primary text default '',
  typography_secondary text default '',
  logo_versions jsonb default '[]',
  packaging_guidelines text default '',
  positioning text default '',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ═══════════════════════════════════════════════════════════════
-- 4. CULTURAL & RISK SYSTEM
-- ═══════════════════════════════════════════════════════════════
create table if not exists risks (
  id text primary key,
  title text not null,
  type text not null, -- legal, pr, financial, cultural
  severity text not null default 'medium', -- low, medium, high, critical
  status text not null default 'open', -- open, monitoring, mitigated, closed
  cancel_risk_score decimal default 0,
  content_sensitivity_score decimal default 0,
  region text default '',
  project_id text,
  brand_id text,
  description text default '',
  mitigation_notes text default '',
  created_by text not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists crisis_playbooks (
  id text primary key,
  title text not null,
  scenario_type text not null,
  steps jsonb default '[]',
  contacts jsonb default '[]',
  created_at timestamptz default now()
);

-- ═══════════════════════════════════════════════════════════════
-- 5. PRODUCT INTELLIGENCE SYSTEM
-- ═══════════════════════════════════════════════════════════════
create table if not exists products (
  id text primary key,
  sku text not null unique,
  name text not null,
  brand_id text not null,
  category text default '',
  status text default 'active', -- active, draft, archived
  lifecycle_stage text default 'launch', -- development, launch, growth, maturity, decline
  price decimal default 0,
  cost decimal default 0,
  inventory int default 0,
  demand_forecast int default 0,
  profitability_score decimal default 0,
  product_market_fit decimal default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ═══════════════════════════════════════════════════════════════
-- 6. QUALITY & ETHICS SYSTEM
-- ═══════════════════════════════════════════════════════════════
create table if not exists quality_checklists (
  id text primary key,
  title text not null,
  type text not null, -- product, service, content
  brand_id text,
  items jsonb default '[]',
  created_at timestamptz default now()
);

create table if not exists quality_issues (
  id text primary key,
  checklist_id text,
  product_id text,
  title text not null,
  description text default '',
  severity text default 'medium',
  status text default 'open',
  reported_by text not null,
  resolved_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists vendors (
  id text primary key,
  name text not null,
  type text default '',
  rating decimal default 0,
  ethical_sourcing_score decimal default 0,
  notes text default '',
  created_at timestamptz default now()
);

-- ═══════════════════════════════════════════════════════════════
-- 7. EDUCATION & PLAYBOOKS SYSTEM
-- ═══════════════════════════════════════════════════════════════
create table if not exists academy_courses (
  id text primary key,
  title text not null,
  description text default '',
  role_target text[] default '{}',
  modules jsonb default '[]',
  status text default 'draft',
  created_at timestamptz default now()
);

create table if not exists sops (
  id text primary key,
  title text not null,
  category text default '',
  steps jsonb default '[]',
  version int default 1,
  created_by text not null,
  created_at timestamptz default now()
);

-- ═══════════════════════════════════════════════════════════════
-- 8. SERVICES MARKETPLACE
-- ═══════════════════════════════════════════════════════════════
create table if not exists services (
  id text primary key,
  name text not null,
  description text default '',
  category text default '',
  price_tiers jsonb default '[]',
  status text default 'active',
  brand_id text,
  created_at timestamptz default now()
);

-- ═══════════════════════════════════════════════════════════════
-- 9. NOTES SYSTEM
-- ═══════════════════════════════════════════════════════════════
create table if not exists notes (
  id text primary key,
  title text default '',
  content text default '',
  author_id text not null,
  project_id text,
  brand_id text,
  idea_id text,
  tags text[] default '{}',
  is_private boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ═══════════════════════════════════════════════════════════════
-- 10. INSPIRATION SYSTEM
-- ═══════════════════════════════════════════════════════════════
create table if not exists inspiration_items (
  id text primary key,
  title text default '',
  type text not null, -- image, link, video, tweet
  url text default '',
  source text default '',
  category text default '',
  tags text[] default '{}',
  brand_id text,
  moodboard_id text,
  saved_by text not null,
  created_at timestamptz default now()
);

create table if not exists moodboards (
  id text primary key,
  name text not null,
  description text default '',
  brand_id text,
  created_by text not null,
  created_at timestamptz default now()
);

-- RLS for new tables
alter table ideas_v2 enable row level security;
alter table creative_briefs enable row level security;
alter table creative_concepts enable row level security;
alter table brand_dna enable row level security;
alter table risks enable row level security;
alter table crisis_playbooks enable row level security;
alter table products enable row level security;
alter table quality_checklists enable row level security;
alter table quality_issues enable row level security;
alter table vendors enable row level security;
alter table academy_courses enable row level security;
alter table sops enable row level security;
alter table services enable row level security;
alter table notes enable row level security;
alter table inspiration_items enable row level security;
alter table moodboards enable row level security;

create policy "Allow all ideas_v2" on ideas_v2 for all using (true) with check (true);
create policy "Allow all creative_briefs" on creative_briefs for all using (true) with check (true);
create policy "Allow all creative_concepts" on creative_concepts for all using (true) with check (true);
create policy "Allow all brand_dna" on brand_dna for all using (true) with check (true);
create policy "Allow all risks" on risks for all using (true) with check (true);
create policy "Allow all crisis_playbooks" on crisis_playbooks for all using (true) with check (true);
create policy "Allow all products" on products for all using (true) with check (true);
create policy "Allow all quality_checklists" on quality_checklists for all using (true) with check (true);
create policy "Allow all quality_issues" on quality_issues for all using (true) with check (true);
create policy "Allow all vendors" on vendors for all using (true) with check (true);
create policy "Allow all academy_courses" on academy_courses for all using (true) with check (true);
create policy "Allow all sops" on sops for all using (true) with check (true);
create policy "Allow all services" on services for all using (true) with check (true);
create policy "Allow all notes" on notes for all using (true) with check (true);
create policy "Allow all inspiration_items" on inspiration_items for all using (true) with check (true);
create policy "Allow all moodboards" on moodboards for all using (true) with check (true);
