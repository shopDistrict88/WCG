-- WCG Operations Core - Client → Order → Project → Payment → Delivery
-- Run after schema.sql and schema-expansion.sql

-- ═══════════════════════════════════════════════════════════════
-- 1. CLIENTS (CRM)
-- ═══════════════════════════════════════════════════════════════
create table if not exists clients (
  id text primary key,
  name text not null,
  email text not null,
  company text default '',
  phone text default '',
  social_links jsonb default '{}',
  brand_id text,
  status text not null default 'lead', -- lead, prospect, active, vip, inactive
  account_manager_id text,
  ltv decimal default 0,
  client_score decimal default 0, -- high value vs low value
  experience_score decimal default 0, -- speed, communication, satisfaction
  at_risk boolean default false,
  notes text default '',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists client_notes (
  id text primary key,
  client_id text not null references clients(id),
  author_id text not null,
  content text not null,
  is_internal boolean default true,
  created_at timestamptz default now()
);

create table if not exists client_attachments (
  id text primary key,
  client_id text not null references clients(id),
  name text not null,
  url text not null,
  type text default 'file',
  uploaded_by text not null,
  created_at timestamptz default now()
);

-- ═══════════════════════════════════════════════════════════════
-- 2. ORDERS (linked to clients, projects, tasks)
-- ═══════════════════════════════════════════════════════════════
create table if not exists orders (
  id text primary key,
  order_number text not null unique,
  client_id text not null references clients(id),
  type text not null, -- service, physical, digital
  title text not null,
  description text default '',
  status text not null default 'new', -- new, approved, in_progress, review, delivered, completed
  price decimal not null default 0,
  deposit_paid decimal default 0,
  deadline text,
  brand_id text,
  project_id text, -- auto-linked project
  assigned_team text[] default '{}',
  priority text default 'normal', -- rush, normal, low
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

create table if not exists order_notes (
  id text primary key,
  order_id text not null references orders(id),
  author_id text not null,
  content text not null,
  is_internal boolean default true,
  created_at timestamptz default now()
);

create table if not exists order_attachments (
  id text primary key,
  order_id text not null references orders(id),
  name text not null,
  url text not null,
  uploaded_by text not null,
  created_at timestamptz default now()
);

-- ═══════════════════════════════════════════════════════════════
-- 3. INVOICES & PAYMENTS
-- ═══════════════════════════════════════════════════════════════
create table if not exists invoices (
  id text primary key,
  invoice_number text not null unique,
  order_id text references orders(id),
  client_id text not null references clients(id),
  amount decimal not null,
  deposit_amount decimal default 0,
  status text not null default 'draft', -- draft, sent, partial, paid, overdue
  due_date text not null,
  paid_at timestamptz,
  payment_method text,
  is_recurring boolean default false,
  stripe_id text,
  created_at timestamptz default now()
);

-- ═══════════════════════════════════════════════════════════════
-- 4. FULFILLMENT (services: revisions, approvals; products: shipping)
-- ═══════════════════════════════════════════════════════════════
create table if not exists order_deliverables (
  id text primary key,
  order_id text not null references orders(id),
  name text not null,
  type text not null, -- file, revision, approval
  url text default '',
  version int default 1,
  status text default 'pending', -- pending, delivered, approved
  delivered_at timestamptz,
  approved_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists inventory_items (
  id text primary key,
  sku text not null,
  name text not null,
  quantity int default 0,
  reserved int default 0,
  brand_id text,
  created_at timestamptz default now()
);

create table if not exists shipments (
  id text primary key,
  order_id text not null references orders(id),
  tracking_number text,
  carrier text,
  status text default 'pending',
  shipped_at timestamptz,
  created_at timestamptz default now()
);

-- ═══════════════════════════════════════════════════════════════
-- 5. CLIENT MESSAGES (portal communication)
-- ═══════════════════════════════════════════════════════════════
create table if not exists client_messages (
  id text primary key,
  client_id text not null references clients(id),
  order_id text,
  author_id text not null,
  author_type text not null, -- internal, client
  content text not null,
  created_at timestamptz default now()
);

-- ═══════════════════════════════════════════════════════════════
-- 6. SERVICE TEMPLATES (pre-built workflows)
-- ═══════════════════════════════════════════════════════════════
create table if not exists service_templates (
  id text primary key,
  name text not null,
  description text default '',
  default_tasks jsonb default '[]',
  created_at timestamptz default now()
);

-- RLS
alter table clients enable row level security;
alter table client_notes enable row level security;
alter table client_attachments enable row level security;
alter table orders enable row level security;
alter table order_tasks enable row level security;
alter table order_notes enable row level security;
alter table order_attachments enable row level security;
alter table invoices enable row level security;
alter table order_deliverables enable row level security;
alter table inventory_items enable row level security;
alter table shipments enable row level security;
alter table client_messages enable row level security;
alter table service_templates enable row level security;

create policy "Allow all clients" on clients for all using (true) with check (true);
create policy "Allow all client_notes" on client_notes for all using (true) with check (true);
create policy "Allow all client_attachments" on client_attachments for all using (true) with check (true);
create policy "Allow all orders" on orders for all using (true) with check (true);
create policy "Allow all order_tasks" on order_tasks for all using (true) with check (true);
create policy "Allow all order_notes" on order_notes for all using (true) with check (true);
create policy "Allow all order_attachments" on order_attachments for all using (true) with check (true);
create policy "Allow all invoices" on invoices for all using (true) with check (true);
create policy "Allow all order_deliverables" on order_deliverables for all using (true) with check (true);
create policy "Allow all inventory_items" on inventory_items for all using (true) with check (true);
create policy "Allow all shipments" on shipments for all using (true) with check (true);
create policy "Allow all client_messages" on client_messages for all using (true) with check (true);
create policy "Allow all service_templates" on service_templates for all using (true) with check (true);
