'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Award, BookOpen, Flame, Heart, Sparkles, TrendingUp } from 'lucide-react';
import { useLibrary } from '@/context/LibraryContext';
import { StarRating } from '@/components/StarRating';

type RecTab = 'all' | 'top_rated' | 'popular' | 'trending' | 'editorial';

export default function RecommendedBooksPage() {
  const { lang, t, books, favourites, isFavourite, toggleFavourite } = useLibrary();
  const [tab, setTab] = useState<RecTab>('all');

  const userInterestsCategories = useMemo(() => {
    const favBookIds = new Set(favourites.map((f) => f.bookId));
    return new Set(
      books.filter((b) => favBookIds.has(b.id)).map((b) => b.categoryId)
    );
  }, [books, favourites]);

  const list = useMemo(() => {
    if (tab === 'top_rated') {
      return [...books].sort(
        (a, b) => b.averageRating - a.averageRating || b.ratingsCount - a.ratingsCount
      );
    }
    if (tab === 'popular') {
      return [...books].sort((a, b) => b.viewsCount - a.viewsCount);
    }
    if (tab === 'trending') {
      return [...books].sort(
        (a, b) => b.createdAt.localeCompare(a.createdAt) || b.viewsCount - a.viewsCount
      );
    }
    if (tab === 'editorial') {
      return books.filter((b) => b.isRecommended);
    }

    // 'all': blend editorial picks, interest match, rating, and popularity
    return [...books].sort((a, b) => {
      const aScore =
        (a.isRecommended ? 30 : 0) +
        (userInterestsCategories.has(a.categoryId) ? 20 : 0) +
        a.averageRating * 5 +
        a.viewsCount / 500;
      const bScore =
        (b.isRecommended ? 30 : 0) +
        (userInterestsCategories.has(b.categoryId) ? 20 : 0) +
        b.averageRating * 5 +
        b.viewsCount / 500;
      return bScore - aScore;
    });
  }, [books, tab, userInterestsCategories]);

  const tabs: Array<{ key: RecTab; label: string; icon: React.ReactNode }> = [
    { key: 'all', label: t.recommended.tabAll, icon: <Sparkles className="w-3.5 h-3.5" /> },
    { key: 'top_rated', label: t.recommended.tabTopRated, icon: <Award className="w-3.5 h-3.5" /> },
    { key: 'popular', label: t.recommended.tabPopular, icon: <Flame className="w-3.5 h-3.5" /> },
    { key: 'trending', label: t.recommended.tabTrending, icon: <TrendingUp className="w-3.5 h-3.5" /> },
    { key: 'editorial', label: t.recommended.tabEditorial, icon: <BookOpen className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-[#C59B43]/30 pb-6">
        <h1 className="font-literary text-3xl sm:text-4xl font-bold text-[#1B4332]">
          {t.recommended.title}
        </h1>
        <p className="mt-2 text-sm text-[#525E55]">{t.recommended.subtitle}</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setTab(item.key)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
              tab === item.key
                ? 'bg-[#1B4332] text-white shadow-sm'
                : 'bg-white text-[#2B372E] border border-[#C59B43]/35 hover:bg-[#EFE6D2]'
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* Detailed Recommendation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {list.map((book) => {
          const fav = isFavourite(book.id);
          return (
            <article
              key={book.id}
              className="literary-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-5"
            >
              <Link href={`/books/${book.slug}`} className="shrink-0 w-32 sm:w-36 mx-auto sm:mx-0">
                <img
                  src={book.coverUrl}
                  alt={book.titleBn}
                  className="w-full aspect-[5/7] object-cover rounded-xl shadow-md"
                />
              </Link>

              <div className="flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#FAF6EE] border border-[#C59B43]/40 px-2.5 py-0.5 text-[10px] font-semibold text-[#1B4332]">
                      {lang === 'bn' ? book.category.nameBn : book.category.nameEn}
                    </span>
                    {book.isRecommended && (
                      <span className="rounded-full bg-[#7C1D26]/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#7C1D26]">
                        {lang === 'bn' ? 'অ্যাডমিন বাছাই' : 'Editor’s Pick'}
                      </span>
                    )}
                  </div>

                  <Link href={`/books/${book.slug}`} className="block group">
                    <h2 className="text-lg font-bold text-[#1B4332] group-hover:text-[#7C1D26] font-bengali-serif">
                      {book.titleBn}{' '}
                      <span className="text-sm font-normal text-[#525E55]">
                        ({book.titleEn})
                      </span>
                    </h2>
                  </Link>

                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-semibold text-[#7C1D26]">
                      {lang === 'bn' ? book.author.nameBn : book.author.nameEn}
                    </span>
                    <StarRating
                      rating={book.averageRating}
                      count={book.ratingsCount}
                      showEmptyText={t.book.noRatings}
                    />
                  </div>

                  <p className="text-xs sm:text-sm text-[#4A5550] line-clamp-3 leading-relaxed">
                    {lang === 'bn' ? book.descriptionBn : book.descriptionEn}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <Link
                    href={`/read/${book.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#1B4332] px-4 py-2 text-xs font-semibold text-white hover:bg-[#122E22] transition"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{t.book.readOnline}</span>
                  </Link>
                  <Link
                    href={`/books/${book.slug}`}
                    className="inline-flex items-center rounded-xl border border-[#D8CEB8] bg-white px-3.5 py-2 text-xs font-semibold text-[#1B4332] hover:bg-[#FAF6EE] transition"
                  >
                    {lang === 'bn' ? 'বিস্তারিত' : 'Details'}
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleFavourite(book.id)}
                    className={`ml-auto p-2 rounded-xl border transition cursor-pointer ${
                      fav
                        ? 'border-[#7C1D26] bg-[#7C1D26]/10 text-[#7C1D26]'
                        : 'border-[#D8CEB8] text-[#525E55] hover:text-[#7C1D26]'
                    }`}
                    aria-label={t.book.addFavourite}
                  >
                    <Heart className={`w-4 h-4 ${fav ? 'fill-[#7C1D26]' : ''}`} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
