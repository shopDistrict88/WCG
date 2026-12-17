-- Seed: Daniel - CEO
-- Run in Supabase SQL Editor: https://supabase.com/dashboard/project/hcwhfjbsrixqvyvgklnj/sql

-- Enable pgcrypto for password hashing
create extension if not exists pgcrypto;

-- Insert user into os_users
insert into os_users (id, name, email, role, avatar, title, brands, joined_date)
values (
  'u_daniel',
  'Daniel',
  'daniel@wilsoncollectivegroup.com',
  'Admin',
  'D',
  'CEO',
  array['all'],
  to_char(now(), 'YYYY-MM-DD')
)
on conflict (email) do update set
  name = excluded.name,
  role = excluded.role,
  avatar = excluded.avatar,
  title = excluded.title,
  brands = excluded.brands;

-- Insert auth credentials (bcrypt hash)
insert into auth_credentials (email, password_hash)
values ('daniel@wilsoncollectivegroup.com', crypt('replace-with-a-strong-password', gen_salt('bf')))
on conflict (email) do update set
  password_hash = crypt('replace-with-a-strong-password', gen_salt('bf'));
