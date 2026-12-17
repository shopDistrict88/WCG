-- Extended tables for workflows, drops, channels, analytics
-- Run after schema.sql and schema-operations-core.sql

-- ═══════════════════════════════════════════════════════════════
-- 1. WORKFLOWS
-- ═══════════════════════════════════════════════════════════════
create table if not exists workflows (
  id text primary key,
  name text not null,
  trigger text not null,
  trigger_type text not null, -- product, campaign, order, inventory, schedule
  status text not null default 'draft', -- active, completed, draft
  last_triggered text,
  times_run int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists workflow_steps (
  id text primary key,
  workflow_id text not null references workflows(id) on delete cascade,
  team text not null,
  action text not null,
  status text not null default 'pending', -- completed, active, pending
  time_ago text,
  sort_order int default 0,
  created_at timestamptz default now()
);

-- ═══════════════════════════════════════════════════════════════
-- 2. PRODUCT DROPS
-- ═══════════════════════════════════════════════════════════════
create table if not exists product_drops (
  id text primary key,
  name text not null,
  brand_id text,
  brand_name text,
  brand_color text,
  release_date text not null,
  drop_type text not null, -- Limited, Open, Pre-order
  status text not null default 'Planning', -- Planning, Production, Ready, Live, Completed
  description text default '',
  live_sales int default 0,
  live_revenue text default '',
  live_traffic text default '',
  live_conversion text default '',
  live_stock_remaining int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists drop_products (
  id text primary key,
  drop_id text not null references product_drops(id) on delete cascade,
  name text not null,
  sku text not null,
  price text not null,
  stock int default 0,
  sort_order int default 0,
  created_at timestamptz default now()
);

create table if not exists drop_production_tasks (
  id text primary key,
  drop_id text not null references product_drops(id) on delete cascade,
  task text not null,
  progress int default 0,
  status text not null default 'pending',
  sort_order int default 0,
  created_at timestamptz default now()
);

create table if not exists drop_checklist (
  id text primary key,
  drop_id text not null references product_drops(id) on delete cascade,
  item text not null,
  done boolean default false,
  sort_order int default 0,
  created_at timestamptz default now()
);

-- ═══════════════════════════════════════════════════════════════
-- 3. CHANNELS (for Messages)
-- ═══════════════════════════════════════════════════════════════
create table if not exists os_channels (
  id text primary key,
  name text not null,
  type text not null, -- project, team, group, brand, cross-brand, general
  brand_id text,
  project_id text,
  team_role text,
  pinned boolean default false,
  cross_brand boolean default false,
  created_at timestamptz default now()
);

create table if not exists os_messages (
  id text primary key,
  channel_id text not null references os_channels(id) on delete cascade,
  author_id text not null,
  content text not null,
  priority text default 'Normal', -- Normal, High, Urgent
  kind text default 'general', -- update, approval_request, question, media, general
  parent_id text references os_messages(id) on delete cascade,
  task_id text,
  project_id text,
  tags jsonb default '[]',
  thread_tags text[] default '{}',
  media jsonb default '[]',
  pinned boolean default false,
  badge text,
  reactions jsonb default '[]',
  created_at timestamptz default now()
);

-- ═══════════════════════════════════════════════════════════════
-- 4. ANALYTICS METRICS (brand traffic, campaigns, etc.)
-- ═══════════════════════════════════════════════════════════════
create table if not exists analytics_traffic (
  id text primary key,
  brand_id text not null,
  brand_name text not null,
  brand_color text default '#3b82f6',
  visitors int default 0,
  page_views int default 0,
  bounce_pct int default 0,
  session_avg text default '0:00',
  period text default 'today', -- today, week, month
  created_at timestamptz default now()
);

create table if not exists analytics_drop_performance (
  id text primary key,
  drop_name text not null,
  brand_name text not null,
  brand_color text default '#3b82f6',
  sold int default 0,
  revenue decimal default 0,
  sell_out_min int default 0,
  conversion_pct decimal default 0,
  created_at timestamptz default now()
);

create table if not exists analytics_live_activity (
  id text primary key,
  activity_type text not null, -- order, user, campaign, alert, social
  text_content text not null,
  brand_id text,
  created_at timestamptz default now()
);

-- RLS
alter table workflows enable row level security;
alter table workflow_steps enable row level security;
alter table product_drops enable row level security;
alter table drop_products enable row level security;
alter table drop_production_tasks enable row level security;
alter table drop_checklist enable row level security;
alter table os_channels enable row level security;
alter table os_messages enable row level security;
alter table analytics_traffic enable row level security;
alter table analytics_drop_performance enable row level security;
alter table analytics_live_activity enable row level security;

create policy "Allow all workflows" on workflows for all using (true) with check (true);
create policy "Allow all workflow_steps" on workflow_steps for all using (true) with check (true);
create policy "Allow all product_drops" on product_drops for all using (true) with check (true);
create policy "Allow all drop_products" on drop_products for all using (true) with check (true);
create policy "Allow all drop_production_tasks" on drop_production_tasks for all using (true) with check (true);
create policy "Allow all drop_checklist" on drop_checklist for all using (true) with check (true);
create policy "Allow all os_channels" on os_channels for all using (true) with check (true);
create policy "Allow all os_messages" on os_messages for all using (true) with check (true);
create policy "Allow all analytics_traffic" on analytics_traffic for all using (true) with check (true);
create policy "Allow all analytics_drop_performance" on analytics_drop_performance for all using (true) with check (true);
create policy "Allow all analytics_live_activity" on analytics_live_activity for all using (true) with check (true);
