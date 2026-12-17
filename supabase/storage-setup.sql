-- Run this in Supabase SQL Editor to enable file uploads
-- Creates "assets" bucket and allows uploads

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'assets',
  'assets',
  true,
  10485760,
  array['image/jpeg','image/png','image/gif','image/webp','image/svg+xml','application/pdf','video/mp4','video/webm','video/quicktime','video/x-msvideo','video/x-matroska','font/woff','font/woff2','application/octet-stream']
)
on conflict (id) do nothing;

drop policy if exists "Allow uploads to assets" on storage.objects;
create policy "Allow uploads to assets" on storage.objects for insert with check (bucket_id = 'assets');

drop policy if exists "Allow public read assets" on storage.objects;
create policy "Allow public read assets" on storage.objects for select using (bucket_id = 'assets');
