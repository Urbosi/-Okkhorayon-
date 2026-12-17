-- ============================================================================
-- অক্ষরায়ন (Okkhorayon) — Complete Digital Bengali Library
-- Supabase PostgreSQL Schema, Relationships, Storage Buckets & RLS Policies
-- ============================================================================

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. PROFILES (extends Supabase auth.users)
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  role text not null default 'reader' check (role in ('reader', 'admin')),
  avatar_url text,
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 2. CATEGORIES
-- ----------------------------------------------------------------------------
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_bn text not null,
  name_en text not null,
  description_bn text not null default '',
  description_en text not null default '',
  icon text not null default 'BookOpen',
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 3. AUTHORS & POETS
-- ----------------------------------------------------------------------------
create table if not exists public.authors (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_bn text not null,
  name_en text not null,
  bio_bn text not null,
  bio_en text not null,
  birth_year integer,
  death_year integer,
  period_bn text not null default '',
  period_en text not null default '',
  region_bn text not null default '',
  region_en text not null default '',
  photo_url text not null,
  notable_works_bn text[] not null default '{}',
  notable_works_en text[] not null default '{}',
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 4. BOOKS (with Copyright, Licensing & Permission Controls)
-- ----------------------------------------------------------------------------
create table if not exists public.books (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title_bn text not null,
  title_en text not null,
  author_id uuid not null references public.authors(id) on delete restrict,
  category_id uuid not null references public.categories(id) on delete restrict,
  description_bn text not null,
  description_en text not null,
  publication_info_bn text not null default '',
  publication_info_en text not null default '',
  publish_year integer,
  page_count integer not null default 12,
  cover_url text not null,
  file_url text not null,
  file_format text not null default 'pdf' check (file_format in ('pdf', 'epub')),
  license_type text not null default 'public_domain'
    check (license_type in ('public_domain', 'author_permission', 'licensed', 'original_submission')),
  copyright_holder text not null default 'Public Domain',
  copyright_notes text not null default '',
  can_read_online boolean not null default true,
  can_download boolean not null default true,
  is_recommended boolean not null default false,
  is_popular boolean not null default false,
  views_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_books_author on public.books(author_id);
create index if not exists idx_books_category on public.books(category_id);

-- ----------------------------------------------------------------------------
-- 5. FAVOURITES
-- ----------------------------------------------------------------------------
create table if not exists public.favourites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  book_id uuid not null references public.books(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, book_id)
);

-- ----------------------------------------------------------------------------
-- 6. READING HISTORY & PROGRESS
-- ----------------------------------------------------------------------------
create table if not exists public.reading_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  book_id uuid not null references public.books(id) on delete cascade,
  current_page integer not null default 1,
  total_pages integer not null default 1,
  progress_percent integer not null default 0 check (progress_percent >= 0 and progress_percent <= 100),
  epub_cfi text,
  last_read_at timestamptz not null default now(),
  unique (user_id, book_id)
);

-- ----------------------------------------------------------------------------
-- 7. BOOKMARKS
-- ----------------------------------------------------------------------------
create table if not exists public.bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  book_id uuid not null references public.books(id) on delete cascade,
  page_number integer not null default 1,
  epub_cfi text,
  note text not null default '',
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 8. RATINGS & REVIEWS (One review per user per book; editable by owner)
-- ----------------------------------------------------------------------------
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  book_id uuid not null references public.books(id) on delete cascade,
  rating integer not null check (rating >= 1 and rating <= 5),
  comment text not null default '',
  is_flagged boolean not null default false,
  is_approved boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, book_id)
);

create index if not exists idx_reviews_book on public.reviews(book_id);

-- ----------------------------------------------------------------------------
-- 9. COPYRIGHT COMPLAINTS
-- ----------------------------------------------------------------------------
create table if not exists public.copyright_complaints (
  id uuid primary key default gen_random_uuid(),
  book_id uuid references public.books(id) on delete set null,
  reporter_name text not null,
  reporter_email text not null,
  reason text not null,
  details text not null,
  status text not null default 'pending' check (status in ('pending', 'reviewing', 'resolved', 'dismissed')),
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- 10. HELPER FUNCTION: Check Admin Role
-- ----------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- ----------------------------------------------------------------------------
-- 11. ROW-LEVEL SECURITY (RLS) POLICIES
-- ----------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.authors enable row level security;
alter table public.books enable row level security;
alter table public.favourites enable row level security;
alter table public.reading_history enable row level security;
alter table public.bookmarks enable row level security;
alter table public.reviews enable row level security;
alter table public.copyright_complaints enable row level security;

-- Profiles
create policy "Public profiles readable by owner or admin"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Categories, Authors, Books: Public read, Admin write
create policy "Categories readable by everyone"
  on public.categories for select using (true);
create policy "Categories manageable by admin"
  on public.categories for all using (public.is_admin());

create policy "Authors readable by everyone"
  on public.authors for select using (true);
create policy "Authors manageable by admin"
  on public.authors for all using (public.is_admin());

create policy "Permitted books readable by everyone"
  on public.books for select using (can_read_online = true or public.is_admin());
create policy "Books manageable by admin"
  on public.books for all using (public.is_admin());

-- Favourites, Reading History, Bookmarks: User-scoped
create policy "Users manage own favourites"
  on public.favourites for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own reading history"
  on public.reading_history for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own bookmarks"
  on public.bookmarks for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Reviews: Public read (approved), Authenticated user insert/update own, Admin manage all
create policy "Approved reviews readable by everyone"
  on public.reviews for select
  using (is_approved = true or auth.uid() = user_id or public.is_admin());

create policy "Registered users create own review"
  on public.reviews for insert
  with check (auth.uid() = user_id);

create policy "Registered users update own review"
  on public.reviews for update
  using (auth.uid() = user_id or public.is_admin());

create policy "Admin deletes reviews"
  on public.reviews for delete
  using (auth.uid() = user_id or public.is_admin());

-- Copyright Complaints: Anyone can submit, Admin views/manages
create policy "Anyone can file copyright complaint"
  on public.copyright_complaints for insert with check (true);
create policy "Admin views and updates complaints"
  on public.copyright_complaints for select using (public.is_admin());
create policy "Admin updates complaints"
  on public.copyright_complaints for update using (public.is_admin());

-- ----------------------------------------------------------------------------
-- 12. SUPABASE STORAGE BUCKETS (book-covers, book-files)
-- ----------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('book-covers', 'book-covers', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('book-files', 'book-files', true)
on conflict (id) do nothing;
