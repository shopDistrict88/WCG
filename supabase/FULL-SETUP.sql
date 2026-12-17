-- ═══════════════════════════════════════════════════════════════════════════════
-- WCG OS - FULL SUPABASE SETUP (paste into Supabase SQL Editor)
-- Run this once. Order: schema → expansion → operations → extended → seed
-- ═══════════════════════════════════════════════════════════════════════════════

-- 1. EXTENSIONS
create extension if not exists "uuid-ossp";
create extension if not exists pgcrypto;

-- 2. AUTH
create table if not exists auth_credentials (
  email text primary key,
  password_hash text not null,
  created_at timestamptz default now()
);

-- 3. CORE TABLES
create table if not exists os_users (
  id text primary key,
  name text not null,
  email text not null unique,
  role text not null,
  avatar text not null default '',
  title text not null default '',
  brands text[] default '{}',
  joined_date text not null,
  created_at timestamptz default now()
);

create table if not exists brands (
  id text primary key,
  name text not null,
  category text not null,
  status text not null,
  color text not null,
  members text[] default '{}',
  description text default '',
  created_at timestamptz default now()
);

create table if not exists projects (
  id text primary key,
  name text not null,
  brand_id text not null,
  description text default '',
  status text not null,
  deadline text not null,
  members text[] default '{}',
  progress int default 0,
  tasks int default 0,
  completed_tasks int default 0,
  created_at timestamptz default now()
);

create table if not exists tasks (
  id text primary key,
  title text not null,
  description text default '',
  project_id text,
  assignee_id text not null,
  priority text not null,
  status text not null,
  due_date text not null,
  comments int default 0,
  attachments int default 0,
  created_at timestamptz default now()
);

create table if not exists campaigns (
  id text primary key,
  name text not null,
  brand_id text not null,
  status text not null,
  start_date text not null,
  end_date text not null,
  budget text default '',
  reach text default '',
  strategy text default '',
  created_at timestamptz default now()
);

create table if not exists ideas (
  id text primary key,
  title text not null,
  description text default '',
  category text not null,
  author_id text not null,
  votes int default 0,
  comments int default 0,
  status text not null,
  created_at text not null,
  created_at_ts timestamptz default now()
);

create table if not exists announcements (
  id text primary key,
  title text not null,
  content text default '',
  author_id text not null,
  date text not null,
  priority text not null,
  created_at timestamptz default now()
);

create table if not exists wiki_articles (
  id text primary key,
  title text not null,
  category text not null,
  content text default '',
  last_updated text not null,
  author_id text not null,
  created_at timestamptz default now()
);

create table if not exists assets (
  id text primary key,
  name text not null,
  type text not null,
  brand_id text not null,
  project_id text,
  url text not null,
  uploaded_by text not null,
  uploaded_at text not null,
  size text default '',
  created_at timestamptz default now()
);

create table if not exists photoshoots (
  id text primary key,
  concept text not null,
  location text default '',
  date text not null,
  brand_id text not null,
  status text not null,
  team_members text[] default '{}',
  shot_count int default 0,
  created_at timestamptz default now()
);

create table if not exists moderation_items (
  id text primary key,
  type text not null,
  reason text not null,
  reported_by text not null,
  status text not null,
  date text not null,
  content text default '',
  created_at timestamptz default now()
);

create table if not exists audit_logs (
  id text primary key,
  user_id text not null,
  action text not null,
  target text not null,
  timestamp text not null,
  created_at timestamptz default now()
);

-- 4. OPERATIONS CORE
create table if not exists clients (
  id text primary key,
  name text not null,
  email text not null,
  company text default '',
  phone text default '',
  social_links jsonb default '{}',
  brand_id text,
  status text not null default 'lead',
  account_manager_id text,
  ltv decimal default 0,
  client_score decimal default 0,
  experience_score decimal default 0,
  at_risk boolean default false,
  notes text default '',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists orders (
  id text primary key,
  order_number text not null unique,
  client_id text not null references clients(id),
  type text not null,
  title text not null,
  description text default '',
  status text not null default 'new',
  price decimal not null default 0,
  deposit_paid decimal default 0,
  deadline text,
  brand_id text,
  project_id text,
  assigned_team text[] default '{}',
  priority text default 'normal',
  profitability decimal default 0,
  service_template_id text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists order_tasks (
  id text primary key,
  order_id text not null references orders(id),
  title text not null,
  status text default 'todo',
  assignee_id text,
  due_date text,
  sort_order int default 0,
  created_at timestamptz default now()
);

create table if not exists invoices (
  id text primary key,
  invoice_number text not null unique,
  order_id text references orders(id),
  client_id text not null references clients(id),
  amount decimal not null,
  deposit_amount decimal default 0,
  status text not null default 'draft',
  due_date text not null,
  paid_at timestamptz,
  payment_method text,
  is_recurring boolean default false,
  stripe_id text,
  created_at timestamptz default now()
);

create table if not exists service_templates (
  id text primary key,
  name text not null,
  description text default '',
  default_tasks jsonb default '[]',
  created_at timestamptz default now()
);

-- 5. EXTENDED (workflows, drops, channels, analytics)
create table if not exists workflows (
  id text primary key,
  name text not null,
  trigger text not null,
  trigger_type text not null,
  status text not null default 'draft',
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
  status text not null default 'pending',
  time_ago text,
  sort_order int default 0,
  created_at timestamptz default now()
);

create table if not exists product_drops (
  id text primary key,
  name text not null,
  brand_id text,
  brand_name text,
  brand_color text,
  release_date text not null,
  drop_type text not null,
  status text not null default 'Planning',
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

create table if not exists os_channels (
  id text primary key,
  name text not null,
  type text not null,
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
  priority text default 'Normal',
  kind text default 'general',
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

create table if not exists analytics_traffic (
  id text primary key,
  brand_id text not null,
  brand_name text not null,
  brand_color text default '#3b82f6',
  visitors int default 0,
  page_views int default 0,
  bounce_pct int default 0,
  session_avg text default '0:00',
  period text default 'today',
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
  activity_type text not null,
  text_content text not null,
  brand_id text,
  created_at timestamptz default now()
);

-- 6. RLS & POLICIES (allow all for anon - tighten in production)
-- Drop existing policies first (safe to re-run; skips if table doesn't exist yet)
do $$ begin
  perform 1 from pg_tables where schemaname='public' and tablename='os_users'; if found then drop policy if exists "Allow all os_users" on os_users; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='brands'; if found then drop policy if exists "Allow all brands" on brands; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='projects'; if found then drop policy if exists "Allow all projects" on projects; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='tasks'; if found then drop policy if exists "Allow all tasks" on tasks; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='campaigns'; if found then drop policy if exists "Allow all campaigns" on campaigns; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='ideas'; if found then drop policy if exists "Allow all ideas" on ideas; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='announcements'; if found then drop policy if exists "Allow all announcements" on announcements; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='wiki_articles'; if found then drop policy if exists "Allow all wiki_articles" on wiki_articles; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='assets'; if found then drop policy if exists "Allow all assets" on assets; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='photoshoots'; if found then drop policy if exists "Allow all photoshoots" on photoshoots; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='moderation_items'; if found then drop policy if exists "Allow all moderation_items" on moderation_items; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='audit_logs'; if found then drop policy if exists "Allow all audit_logs" on audit_logs; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='clients'; if found then drop policy if exists "Allow all clients" on clients; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='orders'; if found then drop policy if exists "Allow all orders" on orders; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='order_tasks'; if found then drop policy if exists "Allow all order_tasks" on order_tasks; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='invoices'; if found then drop policy if exists "Allow all invoices" on invoices; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='service_templates'; if found then drop policy if exists "Allow all service_templates" on service_templates; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='workflows'; if found then drop policy if exists "Allow all workflows" on workflows; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='workflow_steps'; if found then drop policy if exists "Allow all workflow_steps" on workflow_steps; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='product_drops'; if found then drop policy if exists "Allow all product_drops" on product_drops; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='drop_products'; if found then drop policy if exists "Allow all drop_products" on drop_products; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='drop_production_tasks'; if found then drop policy if exists "Allow all drop_production_tasks" on drop_production_tasks; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='drop_checklist'; if found then drop policy if exists "Allow all drop_checklist" on drop_checklist; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='os_channels'; if found then drop policy if exists "Allow all os_channels" on os_channels; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='os_messages'; if found then drop policy if exists "Allow all os_messages" on os_messages; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='analytics_traffic'; if found then drop policy if exists "Allow all analytics_traffic" on analytics_traffic; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='analytics_drop_performance'; if found then drop policy if exists "Allow all analytics_drop_performance" on analytics_drop_performance; end if;
  perform 1 from pg_tables where schemaname='public' and tablename='analytics_live_activity'; if found then drop policy if exists "Allow all analytics_live_activity" on analytics_live_activity; end if;
end $$;

alter table os_users enable row level security;
alter table brands enable row level security;
alter table projects enable row level security;
alter table tasks enable row level security;
alter table campaigns enable row level security;
alter table ideas enable row level security;
alter table announcements enable row level security;
alter table wiki_articles enable row level security;
alter table assets enable row level security;
alter table photoshoots enable row level security;
alter table moderation_items enable row level security;
alter table audit_logs enable row level security;
alter table clients enable row level security;
alter table orders enable row level security;
alter table order_tasks enable row level security;
alter table invoices enable row level security;
alter table service_templates enable row level security;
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

create policy "Allow all os_users" on os_users for all using (true) with check (true);
create policy "Allow all brands" on brands for all using (true) with check (true);
create policy "Allow all projects" on projects for all using (true) with check (true);
create policy "Allow all tasks" on tasks for all using (true) with check (true);
create policy "Allow all campaigns" on campaigns for all using (true) with check (true);
create policy "Allow all ideas" on ideas for all using (true) with check (true);
create policy "Allow all announcements" on announcements for all using (true) with check (true);
create policy "Allow all wiki_articles" on wiki_articles for all using (true) with check (true);
create policy "Allow all assets" on assets for all using (true) with check (true);
create policy "Allow all photoshoots" on photoshoots for all using (true) with check (true);
create policy "Allow all moderation_items" on moderation_items for all using (true) with check (true);
create policy "Allow all audit_logs" on audit_logs for all using (true) with check (true);
create policy "Allow all clients" on clients for all using (true) with check (true);
create policy "Allow all orders" on orders for all using (true) with check (true);
create policy "Allow all order_tasks" on order_tasks for all using (true) with check (true);
create policy "Allow all invoices" on invoices for all using (true) with check (true);
create policy "Allow all service_templates" on service_templates for all using (true) with check (true);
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

-- 7. SEED: CEO accounts
insert into os_users (id, name, email, role, avatar, title, brands, joined_date)
values
  ('u_devin_wilson', 'Devin Wilson', 'support@wilsoncollectivegroup.com', 'Admin', 'DW', 'CEO & Founder', array['all'], to_char(now(), 'YYYY-MM-DD')),
  ('u_daniel', 'Daniel', 'daniel@wilsoncollectivegroup.com', 'Admin', 'D', 'CEO', array['all'], to_char(now(), 'YYYY-MM-DD'))
on conflict (email) do update set name = excluded.name, role = excluded.role, avatar = excluded.avatar, title = excluded.title, brands = excluded.brands;

insert into auth_credentials (email, password_hash)
values
  ('support@wilsoncollectivegroup.com', crypt('replace-with-a-strong-password', gen_salt('bf'))),
  ('daniel@wilsoncollectivegroup.com', crypt('replace-with-a-strong-password', gen_salt('bf')))
on conflict (email) do update set password_hash = excluded.password_hash;

-- 8. STORAGE BUCKET (for file uploads)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('assets', 'assets', true, 10485760, array['image/jpeg','image/png','image/gif','image/webp','image/svg+xml','application/pdf','video/mp4','video/webm','video/quicktime','video/x-msvideo','video/x-matroska','font/woff','font/woff2','application/octet-stream'])
on conflict (id) do nothing;
drop policy if exists "Allow uploads to assets" on storage.objects;
create policy "Allow uploads to assets" on storage.objects for insert with check (bucket_id = 'assets');
drop policy if exists "Allow public read assets" on storage.objects;
create policy "Allow public read assets" on storage.objects for select using (bucket_id = 'assets');
