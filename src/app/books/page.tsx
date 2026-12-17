'use client';

import React, { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { useLibrary } from '@/context/LibraryContext';
import { BookCard } from '@/components/BookCard';

type SortOption = 'popular' | 'rating' | 'newest' | 'title';

function AllBooksContent() {
  const searchParams = useSearchParams();
  return <AllBooksInner key={searchParams.toString()} searchParams={searchParams} />;
}

function AllBooksInner({ searchParams }: { searchParams: ReturnType<typeof useSearchParams> }) {
  const { lang, t, books, authors, categories, loadingLibrary } = useLibrary();

  const initialSort = searchParams.get('sort') as SortOption | null;
  const [query, setQuery] = useState(() => searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(() => searchParams.get('category') || '');
  const [selectedAuthor, setSelectedAuthor] = useState(() => searchParams.get('author') || '');
  const [sortBy, setSortBy] = useState<SortOption>(() =>
    initialSort && ['popular', 'rating', 'newest', 'title'].includes(initialSort)
      ? initialSort
      : 'popular'
  );
  const [visibleCount, setVisibleCount] = useState(8);

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = books.filter((b) => {
      if (selectedCategory && b.category.slug !== selectedCategory) return false;
      if (selectedAuthor && b.author.slug !== selectedAuthor) return false;
      if (!q) return true;

      return (
        b.titleBn.toLowerCase().includes(q) ||
        b.titleEn.toLowerCase().includes(q) ||
        b.author.nameBn.toLowerCase().includes(q) ||
        b.author.nameEn.toLowerCase().includes(q) ||
        b.category.nameBn.toLowerCase().includes(q) ||
        b.category.nameEn.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'rating') {
        return b.averageRating - a.averageRating || b.ratingsCount - a.ratingsCount;
      }
      if (sortBy === 'newest') {
        return b.createdAt.localeCompare(a.createdAt);
      }
      if (sortBy === 'title') {
        const aTitle = lang === 'bn' ? a.titleBn : a.titleEn;
        const bTitle = lang === 'bn' ? b.titleBn : b.titleEn;
        return aTitle.localeCompare(bTitle);
      }
      return b.viewsCount - a.viewsCount;
    });
  }, [books, query, selectedCategory, selectedAuthor, sortBy, lang]);

  const displayedBooks = filteredBooks.slice(0, visibleCount);
  const hasMore = visibleCount < filteredBooks.length;

  function resetAll() {
    setQuery('');
    setSelectedCategory('');
    setSelectedAuthor('');
    setSortBy('popular');
    setVisibleCount(8);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="border-b border-[#C59B43]/30 pb-6">
        <h1 className="font-literary text-3xl sm:text-4xl font-bold text-[#1B4332]">
          {t.catalog.title}
        </h1>
        <p className="mt-2 text-sm text-[#525E55]">{t.catalog.subtitle}</p>
      </div>

      {/* Filters Toolbar */}
      <div className="rounded-2xl border border-[#C59B43]/30 bg-white p-4 sm:p-5 shadow-xs space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[#647067] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(8);
              }}
              placeholder={t.catalog.searchLabel}
              className="w-full rounded-xl border border-[#D8CEB8] bg-[#FAF6EE]/60 pl-10 pr-4 py-2.5 text-sm focus:border-[#1B4332] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Category Filter */}
          <div className="md:col-span-3">
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setVisibleCount(8);
              }}
              className="w-full rounded-xl border border-[#D8CEB8] bg-[#FAF6EE]/60 px-3.5 py-2.5 text-sm focus:border-[#1B4332] focus:bg-white focus:outline-none"
            >
              <option value="">{t.catalog.allCategories}</option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>
                  {lang === 'bn' ? c.nameBn : c.nameEn}
                </option>
              ))}
            </select>
          </div>

          {/* Author Filter */}
          <div className="md:col-span-2">
            <select
              value={selectedAuthor}
              onChange={(e) => {
                setSelectedAuthor(e.target.value);
                setVisibleCount(8);
              }}
              className="w-full rounded-xl border border-[#D8CEB8] bg-[#FAF6EE]/60 px-3.5 py-2.5 text-sm focus:border-[#1B4332] focus:bg-white focus:outline-none"
            >
              <option value="">{t.catalog.allAuthors}</option>
              {authors.map((a) => (
                <option key={a.id} value={a.slug}>
                  {lang === 'bn' ? a.nameBn : a.nameEn}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full rounded-xl border border-[#D8CEB8] bg-[#FAF6EE]/60 px-3.5 py-2.5 text-sm focus:border-[#1B4332] focus:bg-white focus:outline-none"
            >
              <option value="popular">{t.catalog.sortPopular}</option>
              <option value="rating">{t.catalog.sortRating}</option>
              <option value="newest">{t.catalog.sortNewest}</option>
              <option value="title">{t.catalog.sortTitle}</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#525E55]">
          <div className="flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#1B4332]" />
            <span>
              {t.catalog.showing} <strong>{displayedBooks.length}</strong> {t.catalog.of}{' '}
              <strong>{filteredBooks.length}</strong>
            </span>
          </div>
          {(query || selectedCategory || selectedAuthor) && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1 text-[#7C1D26] font-semibold hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.catalog.resetFilters}</span>
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {loadingLibrary ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div key={n} className="h-96 rounded-2xl bg-[#EFE6D5] animate-pulse" />
          ))}
        </div>
      ) : displayedBooks.length === 0 ? (
        <div className="rounded-2xl border border-[#C59B43]/30 bg-white p-12 text-center space-y-3">
          <p className="text-base font-medium text-[#525E55]">{t.catalog.noResults}</p>
          <button
            type="button"
            onClick={resetAll}
            className="rounded-xl bg-[#1B4332] px-5 py-2 text-xs font-semibold text-white hover:bg-[#122E22] cursor-pointer"
          >
            {t.catalog.resetFilters}
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayedBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>

          {hasMore && (
            <div className="flex justify-center pt-4">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 8)}
                className="rounded-xl border border-[#1B4332] bg-white px-7 py-2.5 text-sm font-semibold text-[#1B4332] hover:bg-[#1B4332] hover:text-white transition cursor-pointer"
              >
                {t.catalog.loadMore}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function AllBooksPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm">Loading...</div>}>
      <AllBooksContent />
    </Suspense>
  );
}
