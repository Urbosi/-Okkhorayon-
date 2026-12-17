'use client';

import React from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Compass,
  Feather,
  GraduationCap,
  Heart,
  Landmark,
  MoonStar,
  PenTool,
  ScrollText,
  Smile,
  Sparkles,
  Theater,
} from 'lucide-react';
import { useLibrary } from '@/context/LibraryContext';

const ICON_MAP: Record<string, React.ReactNode> = {
  BookOpen: <BookOpen className="w-6 h-6" />,
  Feather: <Feather className="w-6 h-6" />,
  Sparkles: <Sparkles className="w-6 h-6" />,
  Landmark: <Landmark className="w-6 h-6" />,
  Heart: <Heart className="w-6 h-6" />,
  Compass: <Compass className="w-6 h-6" />,
  ScrollText: <ScrollText className="w-6 h-6" />,
  Smile: <Smile className="w-6 h-6" />,
  GraduationCap: <GraduationCap className="w-6 h-6" />,
  MoonStar: <MoonStar className="w-6 h-6" />,
  Theater: <Theater className="w-6 h-6" />,
  PenTool: <PenTool className="w-6 h-6" />,
};

export default function CategoriesPage() {
  const { lang, t, categories, books } = useLibrary();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-[#C59B43]/30 pb-6">
        <h1 className="font-literary text-3xl sm:text-4xl font-bold text-[#1B4332]">
          {t.categories.title}
        </h1>
        <p className="mt-2 text-sm text-[#525E55]">{t.categories.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => {
          const catBooks = books.filter((b) => b.categoryId === cat.id);
          return (
            <Link
              key={cat.id}
              href={`/books?category=${cat.slug}`}
              className="literary-card rounded-2xl p-6 flex flex-col justify-between gap-4 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1B4332] text-[#E5C687] group-hover:bg-[#7C1D26] transition-colors">
                    {ICON_MAP[cat.icon] || <BookOpen className="w-6 h-6" />}
                  </div>
                  <span className="rounded-full bg-[#FAF6EE] border border-[#C59B43]/40 px-3 py-1 text-xs font-bold text-[#7C1D26]">
                    {catBooks.length} {t.categories.bookCount}
                  </span>
                </div>

                <div>
                  <h2 className="font-bengali-serif text-xl font-bold text-[#1B4332] group-hover:text-[#7C1D26] transition-colors">
                    {cat.nameBn}
                  </h2>
                  <p className="text-xs font-semibold text-[#647067]">{cat.nameEn}</p>
                </div>

                <p className="text-sm text-[#4A5550] leading-relaxed">
                  {lang === 'bn' ? cat.descriptionBn : cat.descriptionEn}
                </p>
              </div>

              <div className="pt-2 border-t border-[#EFE6D5] text-xs font-semibold text-[#1B4332] group-hover:text-[#7C1D26]">
                {lang === 'bn' ? 'এই বিভাগের বই দেখুন →' : 'Explore books in this category →'}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
