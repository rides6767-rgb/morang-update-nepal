-- Run this whole script in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;
create table if not exists public.news (
 id uuid primary key default gen_random_uuid(),
 title text not null,
 slug text not null unique,
 summary text not null,
 content text not null,
 category text not null default 'मोरङ',
 location text,
 image_url text,
 author text not null default 'Morang Update',
 published boolean not null default false,
 created_at timestamptz not null default now(),
 published_at timestamptz
);
create table if not exists public.admin_users (
 user_id uuid primary key references auth.users(id) on delete cascade,
 created_at timestamptz not null default now()
);
alter table public.news enable row level security;
alter table public.admin_users enable row level security;
create or replace function public.is_news_admin()
returns boolean language sql stable security definer
set search_path = public
as $$ select exists(select 1 from public.admin_users where user_id = auth.uid()); $$;
grant execute on function public.is_news_admin() to authenticated;
drop policy if exists "Public can read published news" on public.news;
create policy "Public can read published news" on public.news for select using (published = true or public.is_news_admin());
drop policy if exists "Admins can insert news" on public.news;
create policy "Admins can insert news" on public.news for insert to authenticated with check (public.is_news_admin());
drop policy if exists "Admins can update news" on public.news;
create policy "Admins can update news" on public.news for update to authenticated using (public.is_news_admin()) with check (public.is_news_admin());
drop policy if exists "Admins can delete news" on public.news;
create policy "Admins can delete news" on public.news for delete to authenticated using (public.is_news_admin());
-- Admin membership table is intentionally not publicly readable/writable.
-- Create the Storage bucket from Storage > New bucket: news-images (set Public ON).
-- Then add these storage policies:
drop policy if exists "Public read news images" on storage.objects;
create policy "Public read news images" on storage.objects for select using (bucket_id = 'news-images');
drop policy if exists "Admins upload news images" on storage.objects;
create policy "Admins upload news images" on storage.objects for insert to authenticated with check (bucket_id = 'news-images' and public.is_news_admin());
drop policy if exists "Admins update news images" on storage.objects;
create policy "Admins update news images" on storage.objects for update to authenticated using (bucket_id = 'news-images' and public.is_news_admin()) with check (bucket_id = 'news-images' and public.is_news_admin());
drop policy if exists "Admins delete news images" on storage.objects;
create policy "Admins delete news images" on storage.objects for delete to authenticated using (bucket_id = 'news-images' and public.is_news_admin());
-- After creating an admin user in Authentication > Users, copy their UUID and run:
-- insert into public.admin_users (user_id) values ('PASTE-USER-UUID-HERE');
