'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { BookOpen, Heart, Trash2 } from 'lucide-react';
import { useLibrary } from '@/context/LibraryContext';
import { StarRating } from '@/components/StarRating';

export default function FavouritesPage() {
  const { lang, t, user, books, favourites, toggleFavourite, openAuthModal } =
    useLibrary();

  const favBooks = useMemo(() => {
    const ids = new Set(favourites.map((f) => f.bookId));
    return books.filter((b) => ids.has(b.id));
  }, [books, favourites]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-[#C59B43]/30 pb-6">
        <h1 className="font-literary text-3xl sm:text-4xl font-bold text-[#1B4332]">
          {t.favourite.title}
        </h1>
        <p className="mt-2 text-sm text-[#525E55]">{t.favourite.subtitle}</p>
      </div>

      {!user ? (
        <div className="rounded-2xl border border-[#C59B43]/35 bg-white p-10 text-center space-y-4">
          <Heart className="w-10 h-10 text-[#7C1D26] mx-auto" />
          <p className="text-sm sm:text-base text-[#2B372E]">{t.favourite.loginPrompt}</p>
          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={() => openAuthModal('login')}
              className="rounded-xl bg-[#1B4332] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              {t.auth.login}
            </button>
            <button
              type="button"
              onClick={() => openAuthModal('register')}
              className="rounded-xl bg-[#7C1D26] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              {t.auth.register}
            </button>
          </div>
        </div>
      ) : favBooks.length === 0 ? (
        <div className="rounded-2xl border border-[#C59B43]/35 bg-white p-12 text-center space-y-4">
          <Heart className="w-10 h-10 text-[#D8CEB8] mx-auto" />
          <p className="text-base text-[#525E55]">{t.favourite.empty}</p>
          <Link
            href="/books"
            className="inline-block rounded-xl bg-[#1B4332] px-6 py-2.5 text-sm font-semibold text-white"
          >
            {t.favourite.browseCta}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {favBooks.map((book) => (
            <article
              key={book.id}
              className="literary-card rounded-2xl overflow-hidden flex flex-col"
            >
              <Link href={`/books/${book.slug}`} className="block aspect-[5/7] overflow-hidden">
                <img
                  src={book.coverUrl}
                  alt={book.titleBn}
                  className="w-full h-full object-cover"
                />
              </Link>
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <Link href={`/books/${book.slug}`}>
                    <h2 className="font-bengali-serif font-bold text-base text-[#1B4332] line-clamp-1">
                      {book.titleBn}
                    </h2>
                    <p className="text-xs text-[#525E55] line-clamp-1">{book.titleEn}</p>
                  </Link>
                  <StarRating
                    rating={book.averageRating}
                    count={book.ratingsCount}
                    showEmptyText={t.book.noRatings}
                  />
                  <p className="text-xs font-medium text-[#7C1D26]">
                    {lang === 'bn' ? book.author.nameBn : book.author.nameEn}
                  </p>
                </div>

                <div className="flex gap-2 pt-2 border-t border-[#EFE6D5]">
                  <Link
                    href={`/read/${book.slug}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1B4332] px-3 py-2 text-xs font-semibold text-white hover:bg-[#122E22]"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{t.book.readOnline}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleFavourite(book.id)}
                    title={t.book.removeFavourite}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#7C1D26]/30 bg-[#7C1D26]/5 px-3 py-2 text-xs font-semibold text-[#7C1D26] hover:bg-[#7C1D26] hover:text-white transition cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
