'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  BookOpen,
  Feather,
  Quote,
  Search,
  Sparkles,
  Users,
  Layers,
} from 'lucide-react';
import { useLibrary } from '@/context/LibraryContext';
import { BookCard } from '@/components/BookCard';
import { BENGALI_QUOTES } from '@/lib/i18n';

export default function HomePage() {
  const { lang, t, books, authors, categories, loadingLibrary } = useLibrary();
  const [searchQuery, setSearchQuery] = useState('');
  const [quoteIdx, setQuoteIdx] = useState(0);
  const router = useRouter();

  const popularBooks = useMemo(
    () =>
      [...books]
        .sort((a, b) => (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0) || b.viewsCount - a.viewsCount)
        .slice(0, 4),
    [books]
  );

  const recommendedBooks = useMemo(
    () => books.filter((b) => b.isRecommended).slice(0, 4),
    [books]
  );

  const recentBooks = useMemo(
    () =>
      [...books]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, 4),
    [books]
  );

  const featuredAuthors = useMemo(() => authors.slice(0, 6), [authors]);

  const quote = BENGALI_QUOTES[quoteIdx % BENGALI_QUOTES.length];

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = searchQuery.trim();
    router.push(q ? `/books?q=${encodeURIComponent(q)}` : '/books');
  }

  return (
    <div className="space-y-16 pb-10">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1B4332] via-[#17392B] to-[#10281E] text-[#FAF6EE]">
        {/* Decorative subtle alpona circles */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full border border-[#C59B43]/20 bg-[#C59B43]/5" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full border border-[#C59B43]/15 bg-[#7C1D26]/10" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C59B43]/40 bg-[#FAF6EE]/10 px-3.5 py-1 text-xs font-semibold text-[#E5C687]">
                <Feather className="w-3.5 h-3.5" />
                <span>{t.home.heroBadge}</span>
              </div>

              <div className="space-y-2">
                <h1 className="font-literary text-3xl sm:text-5xl font-bold leading-tight text-white">
                  {t.home.heroTitle}
                </h1>
                <p className="font-bengali-serif text-lg sm:text-2xl font-semibold text-[#E5C687]">
                  {t.home.heroTitleBn}
                </p>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[#DDE6DF] max-w-2xl">
                {t.home.heroIntro}
              </p>

              {/* Prominent Search Bar */}
              <form
                onSubmit={handleSearch}
                className="flex flex-col sm:flex-row gap-2.5 max-w-xl"
              >
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#525E55] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.home.searchPlaceholder}
                    className="w-full rounded-xl bg-white pl-10 pr-4 py-3 text-sm text-[#1C241E] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#7C1D26] px-6 py-3 text-sm font-semibold text-white hover:bg-[#9E2A35] transition shadow-md cursor-pointer"
                >
                  <span>{t.home.searchBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Stats Strip */}
              <div className="flex flex-wrap gap-6 pt-2 text-xs sm:text-sm text-[#E5C687]">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  <span>
                    <strong className="text-white">{books.length}</strong> {t.home.booksAvailable}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>
                    <strong className="text-white">{authors.length}</strong> {t.home.authorsCount}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4" />
                  <span>
                    <strong className="text-white">{categories.length}</strong> {t.home.categoriesCount}
                  </span>
                </div>
              </div>
            </div>

            {/* Hero Showcase Shelf */}
            <div className="lg:col-span-5 hidden sm:grid grid-cols-3 gap-3.5 items-end">
              {books.slice(0, 3).map((b, i) => (
                <Link
                  key={b.id}
                  href={`/books/${b.slug}`}
                  className={`group block rounded-2xl overflow-hidden border border-[#C59B43]/40 shadow-2xl transition-transform duration-300 hover:-translate-y-2 ${
                    i === 1 ? '-translate-y-4' : ''
                  }`}
                >
                  <img
                    src={b.coverUrl}
                    alt={b.titleBn}
                    className="w-full aspect-[5/7] object-cover"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BENGALI QUOTE OF THE DAY */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#C59B43]/40 bg-white px-6 py-6 sm:px-8 sm:py-7 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#7C1D26]/10 text-[#7C1D26]">
              <Quote className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#7C1D26]">
                {t.home.quoteTitle}
              </span>
              <p className="font-bengali-serif text-base sm:text-lg font-semibold text-[#1B4332]">
                “{lang === 'bn' ? quote.quoteBn : quote.quoteEn}”
              </p>
              <p className="text-xs font-medium text-[#525E55]">
                — {lang === 'bn' ? quote.authorBn : quote.authorEn}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setQuoteIdx((prev) => (prev + 1) % BENGALI_QUOTES.length)}
            className="shrink-0 rounded-xl border border-[#C59B43]/50 bg-[#FAF6EE] px-4 py-2 text-xs font-semibold text-[#1B4332] hover:bg-[#EFE6D2] transition cursor-pointer"
          >
            {lang === 'bn' ? 'আরেকটি বাণী পড়ুন' : 'Next Quote'}
          </button>
        </div>
      </section>

      {/* POPULAR BOOKS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-literary text-2xl sm:text-3xl font-bold text-[#1B4332]">
              {t.home.popularTitle}
            </h2>
            <div className="mt-1 h-1 w-14 rounded-full bg-[#7C1D26]" />
          </div>
          <Link
            href="/books?sort=popular"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C1D26] hover:underline"
          >
            <span>{t.home.viewAll}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loadingLibrary ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-96 rounded-2xl bg-[#EFE6D5] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}
      </section>

      {/* RECOMMENDED BOOKS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7C1D26] mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'সম্পাদকের বাছাই' : 'Curated Picks'}</span>
            </div>
            <h2 className="font-literary text-2xl sm:text-3xl font-bold text-[#1B4332]">
              {t.home.recommendedTitle}
            </h2>
            <div className="mt-1 h-1 w-14 rounded-full bg-[#C59B43]" />
          </div>
          <Link
            href="/recommended"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C1D26] hover:underline"
          >
            <span>{t.home.viewAll}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recommendedBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      {/* BOOK CATEGORIES */}
      <section className="bg-[#F2E9D8]/70 border-y border-[#C59B43]/25 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-literary text-2xl sm:text-3xl font-bold text-[#1B4332]">
                {t.home.categoriesTitle}
              </h2>
              <div className="mt-1 h-1 w-14 rounded-full bg-[#1B4332]" />
            </div>
            <Link
              href="/categories"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C1D26] hover:underline"
            >
              <span>{t.home.viewAll}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat) => {
              const count = books.filter((b) => b.categoryId === cat.id).length;
              return (
                <Link
                  key={cat.id}
                  href={`/books?category=${cat.slug}`}
                  className="literary-card rounded-2xl p-4 flex flex-col justify-between gap-2"
                >
                  <div>
                    <h3 className="font-bengali-serif font-bold text-base text-[#1B4332]">
                      {lang === 'bn' ? cat.nameBn : cat.nameEn}
                    </h3>
                    <p className="text-xs text-[#647067] line-clamp-2 mt-1">
                      {lang === 'bn' ? cat.descriptionBn : cat.descriptionEn}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#7C1D26]">
                    {count} {t.categories.bookCount} →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* RECENTLY ADDED BOOKS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-literary text-2xl sm:text-3xl font-bold text-[#1B4332]">
              {t.home.recentTitle}
            </h2>
            <div className="mt-1 h-1 w-14 rounded-full bg-[#7C1D26]" />
          </div>
          <Link
            href="/books?sort=newest"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C1D26] hover:underline"
          >
            <span>{t.home.viewAll}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recentBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      {/* POPULAR AUTHORS & POETS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-literary text-2xl sm:text-3xl font-bold text-[#1B4332]">
              {t.home.authorsTitle}
            </h2>
            <div className="mt-1 h-1 w-14 rounded-full bg-[#C59B43]" />
          </div>
          <Link
            href="/authors"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C1D26] hover:underline"
          >
            <span>{t.home.viewAll}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {featuredAuthors.map((author) => (
            <Link
              key={author.id}
              href={`/books?author=${author.slug}`}
              className="literary-card rounded-2xl p-3.5 text-center space-y-2.5"
            >
              <img
                src={author.photoUrl}
                alt={lang === 'bn' ? author.nameBn : author.nameEn}
                className="w-20 h-20 mx-auto rounded-full object-cover border-2 border-[#C59B43]/50"
              />
              <div>
                <h3 className="text-sm font-bold text-[#1B4332] line-clamp-1 font-bengali-serif">
                  {lang === 'bn' ? author.nameBn : author.nameEn}
                </h3>
                <p className="text-[11px] text-[#647067]">
                  {author.birthYear}–{author.deathYear ?? t.authors.present}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
