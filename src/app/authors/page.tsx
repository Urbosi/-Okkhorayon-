'use client';

import React, { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { BookOpen, MapPin, Clock } from 'lucide-react';
import { useLibrary } from '@/context/LibraryContext';

function AuthorsContent() {
  const { lang, t, authors, books } = useLibrary();
  const searchParams = useSearchParams();
  const [periodFilter, setPeriodFilter] = useState('');
  const [regionFilter, setRegionFilter] = useState('');
  const highlightedSlug = searchParams.get('selected') || '';

  const periods = useMemo(() => {
    const set = new Set<string>();
    authors.forEach((a) => set.add(lang === 'bn' ? a.periodBn : a.periodEn));
    return Array.from(set).filter(Boolean);
  }, [authors, lang]);

  const regions = useMemo(() => {
    const set = new Set<string>();
    authors.forEach((a) => set.add(lang === 'bn' ? a.regionBn : a.regionEn));
    return Array.from(set).filter(Boolean);
  }, [authors, lang]);

  const filteredAuthors = useMemo(() => {
    return authors.filter((a) => {
      const p = lang === 'bn' ? a.periodBn : a.periodEn;
      const r = lang === 'bn' ? a.regionBn : a.regionEn;
      if (periodFilter && p !== periodFilter) return false;
      if (regionFilter && r !== regionFilter) return false;
      return true;
    });
  }, [authors, periodFilter, regionFilter, lang]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-[#C59B43]/30 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-literary text-3xl sm:text-4xl font-bold text-[#1B4332]">
            {t.authors.title}
          </h1>
          <p className="mt-2 text-sm text-[#525E55]">{t.authors.subtitle}</p>
        </div>

        {/* Period & Region Filters */}
        <div className="flex flex-wrap gap-2.5">
          <select
            value={periodFilter}
            onChange={(e) => setPeriodFilter(e.target.value)}
            className="rounded-xl border border-[#D8CEB8] bg-white px-3 py-2 text-xs font-medium text-[#1B4332]"
          >
            <option value="">{t.authors.allPeriods}</option>
            {periods.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>

          <select
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value)}
            className="rounded-xl border border-[#D8CEB8] bg-white px-3 py-2 text-xs font-medium text-[#1B4332]"
          >
            <option value="">{t.authors.allRegions}</option>
            {regions.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredAuthors.map((author) => {
          const authorBooksCount = books.filter((b) => b.authorId === author.id).length;
          const works = lang === 'bn' ? author.notableWorksBn : author.notableWorksEn;
          const isHighlighted = highlightedSlug === author.slug;

          return (
            <article
              key={author.id}
              className={`literary-card rounded-2xl p-6 flex flex-col sm:flex-row gap-5 ${
                isHighlighted ? 'ring-2 ring-[#7C1D26]' : ''
              }`}
            >
              <img
                src={author.photoUrl}
                alt={author.nameBn}
                className="w-28 h-28 rounded-2xl object-cover border-2 border-[#C59B43]/50 shrink-0 mx-auto sm:mx-0"
              />

              <div className="flex-1 space-y-3">
                <div>
                  <h2 className="font-bengali-serif text-xl font-bold text-[#1B4332]">
                    {author.nameBn}
                  </h2>
                  <p className="text-xs font-semibold text-[#7C1D26]">
                    {author.nameEn} • {author.birthYear ?? ''}–
                    {author.deathYear ?? t.authors.present}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 text-[11px] text-[#525E55]">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#1B4332]" />
                    {lang === 'bn' ? author.periodBn : author.periodEn}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#7C1D26]" />
                    {lang === 'bn' ? author.regionBn : author.regionEn}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#2B372E] leading-relaxed">
                  {lang === 'bn' ? author.bioBn : author.bioEn}
                </p>

                {works.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-bold text-[#1B4332]">
                      {t.authors.notableWorks}:
                    </span>
                    {works.map((w) => (
                      <span
                        key={w}
                        className="rounded-lg bg-[#FAF6EE] border border-[#E5DEC9] px-2 py-0.5 text-[11px] text-[#3C4A40]"
                      >
                        {w}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-1">
                  <Link
                    href={`/books?author=${author.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#1B4332] px-4 py-2 text-xs font-semibold text-white hover:bg-[#122E22] transition"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>
                      {t.authors.viewBooks} ({authorBooksCount})
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default function AuthorsPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm">Loading...</div>}>
      <AuthorsContent />
    </Suspense>
  );
}
