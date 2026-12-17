'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BookOpen, Download, Heart, Lock } from 'lucide-react';
import type { BookWithMeta } from '@/types/library';
import { useLibrary } from '@/context/LibraryContext';
import { StarRating } from '@/components/StarRating';

interface BookCardProps {
  book: BookWithMeta;
}

export function BookCard({ book }: BookCardProps) {
  const { lang, t, isFavourite, toggleFavourite } = useLibrary();
  const [busyFav, setBusyFav] = useState(false);

  const fav = isFavourite(book.id);

  async function handleFav(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (busyFav) return;
    setBusyFav(true);
    try {
      await toggleFavourite(book.id);
    } finally {
      setBusyFav(false);
    }
  }

  return (
    <article className="literary-card rounded-2xl overflow-hidden flex flex-col h-full">
      {/* Cover */}
      <Link
        href={`/books/${book.slug}`}
        className="relative block aspect-[5/7] bg-[#1B4332]/5 overflow-hidden group"
      >
        <img
          src={book.coverUrl}
          alt={lang === 'bn' ? book.titleBn : book.titleEn}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-[#FAF6EE]/95 px-2.5 py-0.5 text-[10px] font-semibold text-[#1B4332] border border-[#C59B43]/40 shadow-xs">
            {lang === 'bn' ? book.category.nameBn : book.category.nameEn}
          </span>
        </div>
        <span className="absolute top-2.5 right-2.5 rounded-md bg-[#1B4332]/90 px-2 py-0.5 text-[10px] font-bold uppercase text-[#E5C687]">
          {book.fileFormat}
        </span>
      </Link>

      {/* Details */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div className="space-y-1.5">
          <Link href={`/books/${book.slug}`} className="block group">
            <h3 className="text-base font-bold text-[#1B4332] leading-snug group-hover:text-[#7C1D26] transition-colors font-bengali-serif line-clamp-1">
              {book.titleBn}
            </h3>
            <p className="text-xs text-[#525E55] font-medium line-clamp-1">
              {book.titleEn}
            </p>
          </Link>

          {/* Public rating directly below book title */}
          <div className="pt-0.5">
            <StarRating
              rating={book.averageRating}
              count={book.ratingsCount}
              showEmptyText={t.book.noRatings}
            />
          </div>

          <Link
            href={`/authors?selected=${book.author.slug}`}
            className="block text-xs font-medium text-[#7C1D26] hover:underline truncate pt-0.5"
          >
            {lang === 'bn' ? book.author.nameBn : book.author.nameEn}
          </Link>
        </div>

        {/* Actions */}
        <div className="space-y-2 pt-2 border-t border-[#EFE6D5]">
          <div className="flex items-center gap-1.5">
            <Link
              href={`/read/${book.slug}`}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1B4332] px-3 py-2 text-xs font-semibold text-white hover:bg-[#122E22] transition"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{t.book.readOnline}</span>
            </Link>

            <button
              type="button"
              onClick={handleFav}
              disabled={busyFav}
              title={fav ? t.book.removeFavourite : t.book.addFavourite}
              aria-label={fav ? t.book.removeFavourite : t.book.addFavourite}
              className={`inline-flex items-center justify-center rounded-xl border px-2.5 py-2 transition cursor-pointer ${
                fav
                  ? 'border-[#7C1D26] bg-[#7C1D26]/10 text-[#7C1D26]'
                  : 'border-[#D8CEB8] bg-white text-[#525E55] hover:border-[#7C1D26] hover:text-[#7C1D26]'
              }`}
            >
              <Heart className={`w-4 h-4 ${fav ? 'fill-[#7C1D26]' : ''}`} />
            </button>
          </div>

          {book.canDownload ? (
            <a
              href={book.fileUrl}
              download
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#C59B43]/50 bg-[#FAF6EE] px-3 py-1.5 text-[11px] font-semibold text-[#1B4332] hover:bg-[#EFE6D2] transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>
                {t.book.download} ({book.fileFormat.toUpperCase()})
              </span>
            </a>
          ) : (
            <div className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F3ECE0] px-3 py-1.5 text-[11px] font-medium text-[#647067]">
              <Lock className="w-3 h-3" />
              <span>{t.book.downloadRestricted}</span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
