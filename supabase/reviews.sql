-- Prayer Tracker website — reviews table
-- Run this once in the Supabase SQL Editor (project muoaftmxukqvpdonfpai).
-- Public visitors can read published reviews and submit new ones.
-- Only published reviews (is_published = true) are shown on the website.

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text check (name is null or char_length(name) <= 60),
  rating smallint not null check (rating between 1 and 5),
  message text check (message is null or char_length(message) <= 1000),
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists reviews_published_created_idx
  on public.reviews (is_published, created_at desc);

alter table public.reviews enable row level security;

revoke all on public.reviews from anon, authenticated;
grant select, insert on public.reviews to anon, authenticated;

drop policy if exists "Public can read published reviews" on public.reviews;
create policy "Public can read published reviews"
  on public.reviews
  for select
  to anon, authenticated
  using (is_published = true);

drop policy if exists "Public can submit reviews" on public.reviews;
create policy "Public can submit reviews"
  on public.reviews
  for insert
  to anon, authenticated
  with check (
    is_published = true
    and rating between 1 and 5
    and (name is null or char_length(name) <= 60)
    and (message is null or char_length(message) <= 1000)
  );

-- To hide a review without deleting it:
-- update public.reviews set is_published = false where id = '<review-id>';
