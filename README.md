# অক্ষরায়ন (Okkhorayon) — Complete Digital Bengali Library

**Tagline:** *অক্ষরে অক্ষরে গড়ে উঠুক সাহিত্যের পৃথিবী।*

A modern, bilingual (**বাংলা / English**) digital library built with **Next.js (App Router + TypeScript)**, **Tailwind CSS**, **PDF.js**, **EPUB.js**, and **Supabase** readiness.

## Features
- **Bilingual UI (`বাংলা` / `EN`)** across header, navigation, catalog, reader, and admin dashboard.
- **Full Book Catalogue & Discovery:** Search by title/author, filter by 12 literary categories & authors, sort by popularity/rating/newest/title, and Load More pagination.
- **Recommended Books & Public Ratings:** Star ratings shown on cards & details pages, reader reviews with edit support and spam moderation.
- **In-Browser PDF & EPUB Reader:** Powered by `pdfjs-dist` and `epubjs` with page navigation, zoom, fullscreen, Warm Cream / White / Night themes, bookmarks, and saved reading progress.
- **Copyright & Licensing Controls:** Supports Public Domain, Author Permission, Licensed (read-only), and Original Submissions, disabling downloads where restricted.
- **Admin Dashboard:** Manage books, cover/book file uploads, authors, categories, reviews, registered users, and copyright inquiries.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Demo Accounts (Built-in Local Store)
- **Reader:** `reader@okkhorayon.org` / `Reader@123`
- **Admin:** `admin@okkhorayon.org` / `Admin@123`

### Connecting Supabase (Optional)
1. Copy `.env.example` to `.env.local` and fill in your Supabase URL and keys.
2. Run `supabase/schema.sql` in your Supabase SQL Editor to create all tables, relationships, storage buckets, and Row-Level Security (RLS) policies.
