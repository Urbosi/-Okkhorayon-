'use client';

import React, { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Bookmark,
  BookOpen,
  Heart,
  History,
  MessageSquare,
  Trash2,
  User,
} from 'lucide-react';
import { useLibrary } from '@/context/LibraryContext';
import { StarRating } from '@/components/StarRating';

type ProfileTab = 'profile' | 'history' | 'bookmarks' | 'reviews';

function ProfileContent() {
  const {
    lang,
    t,
    user,
    books,
    favourites,
    readingHistory,
    bookmarks,
    myReviews,
    openAuthModal,
    refreshAuth,
  } = useLibrary();

  const searchParams = useSearchParams();
  const qTab = searchParams.get('tab') as ProfileTab | null;
  const initialTab: ProfileTab =
    qTab && ['profile', 'history', 'bookmarks', 'reviews'].includes(qTab) ? qTab : 'profile';
  const [selectedTab, setSelectedTab] = useState<ProfileTab | null>(null);
  const tab = selectedTab ?? initialTab;
  const setTab = (next: ProfileTab) => setSelectedTab(next);

  const bookMap = useMemo(() => new Map(books.map((b) => [b.id, b])), [books]);

  async function removeBookmark(id: string) {
    await fetch(`/api/bookmarks?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    await refreshAuth();
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
        <User className="w-12 h-12 text-[#1B4332] mx-auto" />
        <h1 className="text-2xl font-bold text-[#1B4332]">{t.auth.profile}</h1>
        <p className="text-sm text-[#525E55]">
          {lang === 'bn'
            ? 'আপনার প্রোফাইল, পড়ার ইতিহাস ও বুকমার্ক দেখতে লগইন করুন।'
            : 'Please sign in to view your profile, reading history, bookmarks, and reviews.'}
        </p>
        <button
          type="button"
          onClick={() => openAuthModal('login')}
          className="rounded-xl bg-[#1B4332] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
        >
          {t.auth.login}
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Card */}
      <div className="rounded-3xl bg-[#1B4332] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-2xl bg-[#FAF6EE]/15 border border-[#C59B43]/50 flex items-center justify-center text-xl font-bold text-[#E5C687]">
            {user.fullName.charAt(0)}
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold font-bengali-serif">
              {user.fullName}
            </h1>
            <p className="text-xs text-[#D7E0DA]">
              {user.email} •{' '}
              <span className="uppercase font-semibold text-[#E5C687]">{user.role}</span>
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 text-xs">
          <Link
            href="/favourites"
            className="rounded-xl bg-white/10 px-3.5 py-2 font-semibold hover:bg-white/20 inline-flex items-center gap-1.5"
          >
            <Heart className="w-3.5 h-3.5 text-[#E5C687]" />
            <span>
              {t.nav.favourite} ({favourites.length})
            </span>
          </Link>
          {user.role === 'admin' && (
            <Link
              href="/admin"
              className="rounded-xl bg-[#7C1D26] px-3.5 py-2 font-semibold hover:bg-[#9E2A35]"
            >
              {t.nav.admin} Dashboard
            </Link>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { key: 'profile', label: t.auth.profile, icon: <User className="w-4 h-4" /> },
            {
              key: 'history',
              label: `${t.auth.readingHistory} (${readingHistory.length})`,
              icon: <History className="w-4 h-4" />,
            },
            {
              key: 'bookmarks',
              label: `${t.auth.bookmarks} (${bookmarks.length})`,
              icon: <Bookmark className="w-4 h-4" />,
            },
            {
              key: 'reviews',
              label: `${t.auth.myReviews} (${myReviews.length})`,
              icon: <MessageSquare className="w-4 h-4" />,
            },
          ] as const
        ).map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setTab(item.key)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
              tab === item.key
                ? 'bg-[#1B4332] text-white'
                : 'bg-white border border-[#C59B43]/35 text-[#2B372E] hover:bg-[#EFE6D2]'
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {tab === 'profile' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl bg-white border border-[#C59B43]/30 p-5">
            <span className="text-xs text-[#647067]">{t.nav.favourite}</span>
            <p className="text-3xl font-bold text-[#1B4332] mt-1">{favourites.length}</p>
          </div>
          <div className="rounded-2xl bg-white border border-[#C59B43]/30 p-5">
            <span className="text-xs text-[#647067]">{t.auth.readingHistory}</span>
            <p className="text-3xl font-bold text-[#1B4332] mt-1">
              {readingHistory.length}
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[#C59B43]/30 p-5">
            <span className="text-xs text-[#647067]">{t.auth.myReviews}</span>
            <p className="text-3xl font-bold text-[#7C1D26] mt-1">{myReviews.length}</p>
          </div>
        </div>
      )}

      {tab === 'history' && (
        <div className="space-y-3">
          {readingHistory.length === 0 ? (
            <div className="rounded-2xl bg-white p-8 text-center text-sm text-[#647067]">
              {lang === 'bn' ? 'এখনো কোনো পড়ার ইতিহাস নেই।' : 'No reading history yet.'}
            </div>
          ) : (
            readingHistory.map((item) => {
              const b = bookMap.get(item.bookId);
              if (!b) return null;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-white border border-[#C59B43]/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={b.coverUrl}
                      alt={b.titleBn}
                      className="w-12 h-16 rounded-lg object-cover"
                    />
                    <div>
                      <h3 className="font-bold text-[#1B4332] font-bengali-serif">
                        {b.titleBn}
                      </h3>
                      <p className="text-xs text-[#525E55]">
                        {t.reader.page} {item.currentPage} / {item.totalPages} ({item.progressPercent}%)
                      </p>
                      <div className="mt-1.5 h-1.5 w-40 rounded-full bg-[#EFE6D5] overflow-hidden">
                        <div
                          className="h-full bg-[#1B4332]"
                          style={{ width: `${item.progressPercent}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <Link
                    href={`/read/${b.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#1B4332] px-4 py-2 text-xs font-semibold text-white"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{lang === 'bn' ? 'পড়া চালিয়ে যান' : 'Continue Reading'}</span>
                  </Link>
                </div>
              );
            })
          )}
        </div>
      )}

      {tab === 'bookmarks' && (
        <div className="space-y-3">
          {bookmarks.length === 0 ? (
            <div className="rounded-2xl bg-white p-8 text-center text-sm text-[#647067]">
              {lang === 'bn' ? 'কোনো বুকমার্ক সংরক্ষিত নেই।' : 'No saved bookmarks yet.'}
            </div>
          ) : (
            bookmarks.map((bm) => {
              const b = bookMap.get(bm.bookId);
              if (!b) return null;
              return (
                <div
                  key={bm.id}
                  className="rounded-2xl bg-white border border-[#C59B43]/30 p-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <Link
                      href={`/read/${b.slug}`}
                      className="font-bold text-[#1B4332] hover:text-[#7C1D26] font-bengali-serif"
                    >
                      {b.titleBn} — {t.reader.page} {bm.pageNumber}
                    </Link>
                    <p className="text-xs text-[#525E55] mt-0.5">{bm.note}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/read/${b.slug}`}
                      className="rounded-lg bg-[#FAF6EE] border border-[#C59B43]/40 px-3 py-1.5 text-xs font-semibold text-[#1B4332]"
                    >
                      {t.book.readOnline}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeBookmark(bm.id)}
                      className="p-2 text-[#7C1D26] hover:bg-[#7C1D26]/10 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {tab === 'reviews' && (
        <div className="space-y-3">
          {myReviews.length === 0 ? (
            <div className="rounded-2xl bg-white p-8 text-center text-sm text-[#647067]">
              {lang === 'bn' ? 'আপনি এখনো কোনো রিভিউ দেননি।' : 'You have not written any reviews yet.'}
            </div>
          ) : (
            myReviews.map((rev) => {
              const b = bookMap.get(rev.bookId);
              if (!b) return null;
              return (
                <div
                  key={rev.id}
                  className="rounded-2xl bg-white border border-[#C59B43]/30 p-5 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Link
                      href={`/books/${b.slug}`}
                      className="font-bold text-[#1B4332] hover:text-[#7C1D26] font-bengali-serif"
                    >
                      {b.titleBn} ({b.titleEn})
                    </Link>
                    <StarRating rating={rev.rating} />
                  </div>
                  <p className="text-sm text-[#2B372E]">{rev.comment}</p>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}

export default function ProfilePage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm">Loading...</div>}>
      <ProfileContent />
    </Suspense>
  );
}
