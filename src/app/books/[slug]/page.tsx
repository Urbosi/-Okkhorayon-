'use client';

import React, { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Download,
  Flag,
  Heart,
  Layers,
  Lock,
  ShieldCheck,
  Star,
  User,
} from 'lucide-react';
import { useLibrary } from '@/context/LibraryContext';
import { StarRating } from '@/components/StarRating';
import { BookCard } from '@/components/BookCard';
import { getLicenseLabel } from '@/lib/i18n';

function BookDetailsContent() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;

  const {
    lang,
    t,
    books,
    reviews,
    user,
    openAuthModal,
    isFavourite,
    toggleFavourite,
    refreshLibrary,
    refreshAuth,
  } = useLibrary();

  const book = useMemo(
    () => books.find((b) => b.slug === slug || b.id === slug),
    [books, slug]
  );

  const bookReviews = useMemo(
    () =>
      book
        ? reviews
            .filter((r) => r.bookId === book.id && r.isApproved)
            .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
        : [],
    [reviews, book]
  );

  const existingUserReview = useMemo(
    () =>
      user && book
        ? bookReviews.find((r) => r.userId === user.id)
        : undefined,
    [bookReviews, user, book]
  );

  const relatedBooks = useMemo(() => {
    if (!book) return [];
    return books
      .filter(
        (b) =>
          b.id !== book.id &&
          (b.categoryId === book.categoryId || b.authorId === book.authorId)
      )
      .slice(0, 4);
  }, [books, book]);

  const [ratingOverride, setRatingOverride] = useState<number | null>(null);
  const [commentOverride, setCommentOverride] = useState<string | null>(null);
  const rating = ratingOverride ?? existingUserReview?.rating ?? 5;
  const comment = commentOverride ?? existingUserReview?.comment ?? '';
  const setRating = (val: number) => setRatingOverride(val);
  const setComment = (val: string) => setCommentOverride(val);

  const [reviewMsg, setReviewMsg] = useState('');
  const [reviewErr, setReviewErr] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const [showComplaint, setShowComplaint] = useState(false);
  const [reporterName, setReporterName] = useState('');
  const [reporterEmail, setReporterEmail] = useState('');
  const [reason, setReason] = useState('');
  const [details, setDetails] = useState('');
  const [complaintSuccess, setComplaintSuccess] = useState(false);

  if (!book) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-[#1B4332]">
          {lang === 'bn' ? 'বইটি খুঁজে পাওয়া যায়নি' : 'Book not found'}
        </h1>
        <Link
          href="/books"
          className="inline-block rounded-xl bg-[#1B4332] px-5 py-2.5 text-sm font-semibold text-white"
        >
          {t.nav.allBooks}
        </Link>
      </div>
    );
  }

  const fav = isFavourite(book.id);

  async function handleReviewSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!book) return;
    if (!user) {
      openAuthModal('login');
      return;
    }
    setReviewMsg('');
    setReviewErr('');
    setSubmittingReview(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookId: book.id, rating, comment }),
      });
      const data = await res.json();
      if (!res.ok) {
        setReviewErr(data.error || 'Could not save review.');
        return;
      }
      await Promise.all([refreshLibrary(), refreshAuth()]);
      setReviewMsg(
        data.updated
          ? lang === 'bn'
            ? 'আপনার রেটিং ও রিভিউ আপডেট হয়েছে।'
            : 'Your rating and review have been updated.'
          : lang === 'bn'
          ? 'আপনার রেটিং ও রিভিউ জমা হয়েছে!'
          : 'Your rating and review have been published!'
      );
    } finally {
      setSubmittingReview(false);
    }
  }

  async function handleComplaintSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!book) return;
    const res = await fetch('/api/complaints', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        bookId: book.id,
        reporterName,
        reporterEmail,
        reason,
        details,
      }),
    });
    if (res.ok) {
      setComplaintSuccess(true);
      setReporterName('');
      setReporterEmail('');
      setReason('');
      setDetails('');
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-14">
      {/* Main Book Overview Card */}
      <div className="rounded-3xl border border-[#C59B43]/35 bg-white p-6 sm:p-10 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Cover */}
          <div className="md:col-span-4 lg:col-span-3">
            <div className="overflow-hidden rounded-2xl border border-[#C59B43]/40 shadow-xl">
              <img
                src={book.coverUrl}
                alt={book.titleBn}
                className="w-full aspect-[5/7] object-cover"
              />
            </div>
          </div>

          {/* Info */}
          <div className="md:col-span-8 lg:col-span-9 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={`/books?category=${book.category.slug}`}
                className="inline-flex items-center gap-1 rounded-full bg-[#FAF6EE] border border-[#C59B43]/40 px-3 py-1 text-xs font-semibold text-[#1B4332] hover:bg-[#EFE6D2]"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? book.category.nameBn : book.category.nameEn}</span>
              </Link>
              <span className="rounded-full bg-[#1B4332] px-3 py-1 text-xs font-bold uppercase text-[#E5C687]">
                {book.fileFormat}
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-baseline gap-3">
                <h1 className="font-bengali-serif text-3xl sm:text-4xl font-bold text-[#1B4332]">
                  {book.titleBn}
                </h1>
                <StarRating
                  rating={book.averageRating}
                  count={book.ratingsCount}
                  size="md"
                  showEmptyText={t.book.noRatings}
                />
              </div>
              <p className="font-literary text-lg text-[#525E55]">{book.titleEn}</p>
            </div>

            {/* Author */}
            <div className="flex items-center gap-2 text-sm">
              <User className="w-4 h-4 text-[#7C1D26]" />
              <span className="text-[#525E55]">{t.book.author}:</span>
              <Link
                href={`/authors?selected=${book.author.slug}`}
                className="font-semibold text-[#7C1D26] hover:underline"
              >
                {lang === 'bn' ? book.author.nameBn : book.author.nameEn}
              </Link>
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
                {t.book.description}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#2B372E]">
                {lang === 'bn' ? book.descriptionBn : book.descriptionEn}
              </p>
            </div>

            {/* Metadata Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-2xl bg-[#FAF6EE] p-4 border border-[#E5DEC9] text-xs">
              <div>
                <span className="text-[#647067] block">{t.book.publication}</span>
                <span className="font-semibold text-[#1B4332]">
                  {lang === 'bn' ? book.publicationInfoBn : book.publicationInfoEn}
                </span>
              </div>
              <div>
                <span className="text-[#647067] block">{t.book.year} & {t.book.pages}</span>
                <span className="font-semibold text-[#1B4332] inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {book.publishYear ?? '—'} • {book.pageCount} {lang === 'bn' ? 'পৃষ্ঠা' : 'pages'}
                </span>
              </div>
              <div>
                <span className="text-[#647067] block">{t.book.license}</span>
                <span className="font-semibold text-[#1B4332] inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#1B4332]" />
                  {getLicenseLabel(book.licenseType, lang)}
                </span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={`/read/${book.slug}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#1B4332] px-6 py-3 text-sm font-semibold text-white hover:bg-[#122E22] transition shadow-sm"
              >
                <BookOpen className="w-4 h-4" />
                <span>{t.book.readOnline}</span>
              </Link>

              {book.canDownload ? (
                <a
                  href={book.fileUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-xl border border-[#C59B43] bg-[#FAF6EE] px-5 py-3 text-sm font-semibold text-[#1B4332] hover:bg-[#EFE6D2] transition"
                >
                  <Download className="w-4 h-4" />
                  <span>
                    {t.book.download} ({book.fileFormat.toUpperCase()})
                  </span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl bg-[#F3ECE0] px-4 py-3 text-xs font-semibold text-[#647067]">
                  <Lock className="w-4 h-4" />
                  <span>{t.book.downloadRestricted}</span>
                </span>
              )}

              <button
                type="button"
                onClick={() => toggleFavourite(book.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition cursor-pointer ${
                  fav
                    ? 'border-[#7C1D26] bg-[#7C1D26] text-white'
                    : 'border-[#7C1D26]/40 bg-white text-[#7C1D26] hover:bg-[#7C1D26]/5'
                }`}
              >
                <Heart className={`w-4 h-4 ${fav ? 'fill-white' : ''}`} />
                <span>{fav ? t.book.savedFavourite : t.book.addFavourite}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowComplaint((prev) => !prev);
                  setComplaintSuccess(false);
                }}
                className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-[#647067] hover:text-[#7C1D26] cursor-pointer"
              >
                <Flag className="w-3.5 h-3.5" />
                <span>{t.book.reportCopyright}</span>
              </button>
            </div>

            {showComplaint && (
              <form
                onSubmit={handleComplaintSubmit}
                className="rounded-2xl border border-[#7C1D26]/30 bg-[#FAF6EE] p-5 space-y-3"
              >
                <h3 className="text-sm font-bold text-[#7C1D26]">
                  {t.book.reportCopyright}
                </h3>
                {complaintSuccess ? (
                  <p className="text-xs font-semibold text-[#1B4332]">
                    {lang === 'bn'
                      ? 'আপনার কপিরাইট অভিযোগটি অ্যাডমিন পর্যালোচনার জন্য জমা হয়েছে।'
                      : 'Thank you. Your copyright inquiry has been submitted for admin review.'}
                  </p>
                ) : (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={reporterName}
                        onChange={(e) => setReporterName(e.target.value)}
                        placeholder={lang === 'bn' ? 'আপনার নাম' : 'Your Name'}
                        className="rounded-xl border border-[#D8CEB8] bg-white px-3 py-2 text-xs"
                      />
                      <input
                        type="email"
                        required
                        value={reporterEmail}
                        onChange={(e) => setReporterEmail(e.target.value)}
                        placeholder={lang === 'bn' ? 'ইমেইল ঠিকানা' : 'Email Address'}
                        className="rounded-xl border border-[#D8CEB8] bg-white px-3 py-2 text-xs"
                      />
                    </div>
                    <input
                      type="text"
                      required
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      placeholder={lang === 'bn' ? 'অভিযোগের কারণ' : 'Reason / Rights Claim'}
                      className="w-full rounded-xl border border-[#D8CEB8] bg-white px-3 py-2 text-xs"
                    />
                    <textarea
                      required
                      rows={2}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder={lang === 'bn' ? 'বিস্তারিত লিখুন...' : 'Details...'}
                      className="w-full rounded-xl border border-[#D8CEB8] bg-white px-3 py-2 text-xs"
                    />
                    <button
                      type="submit"
                      className="rounded-xl bg-[#7C1D26] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                    >
                      {lang === 'bn' ? 'অভিযোগ জমা দিন' : 'Submit Report'}
                    </button>
                  </>
                )}
              </form>
            )}
          </div>
        </div>
      </div>

      {/* RATINGS & REVIEWS SECTION */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Submit / Edit Review Box */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[#C59B43]/35 bg-white p-6 space-y-4">
            <h2 className="font-literary text-xl font-bold text-[#1B4332]">
              {existingUserReview ? t.book.editReview : t.book.submitReview}
            </h2>

            {user ? (
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div>
                  <span className="block text-xs font-semibold text-[#525E55] mb-1.5">
                    {t.book.rating} ({rating}/5)
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setRating(val)}
                        className="p-1 cursor-pointer"
                        aria-label={`Rate ${val} stars`}
                      >
                        <Star
                          className={`w-6 h-6 transition ${
                            val <= rating
                              ? 'fill-[#C59B43] text-[#C59B43]'
                              : 'text-[#D6CCB5]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  rows={4}
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={t.book.reviewPlaceholder}
                  className="w-full rounded-xl border border-[#D8CEB8] bg-[#FAF6EE]/50 px-3.5 py-2.5 text-sm focus:border-[#1B4332] focus:bg-white focus:outline-none"
                />

                {reviewErr && (
                  <p className="text-xs font-medium text-[#7C1D26]">{reviewErr}</p>
                )}
                {reviewMsg && (
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-[#1B4332]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{reviewMsg}</span>
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submittingReview}
                  className="w-full rounded-xl bg-[#1B4332] py-2.5 text-sm font-semibold text-white hover:bg-[#122E22] transition cursor-pointer"
                >
                  {existingUserReview ? t.book.updateReview : t.book.saveReview}
                </button>
              </form>
            ) : (
              <div className="rounded-xl bg-[#FAF6EE] p-4 space-y-3 border border-[#E5DEC9]">
                <p className="text-sm text-[#525E55]">{t.book.loginToReview}</p>
                <button
                  type="button"
                  onClick={() => openAuthModal('login')}
                  className="rounded-xl bg-[#7C1D26] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  {t.auth.login}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Public Reader Reviews List */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-literary text-2xl font-bold text-[#1B4332]">
              {t.book.reviewsTitle} ({bookReviews.length})
            </h2>
          </div>

          {bookReviews.length === 0 ? (
            <div className="rounded-2xl border border-[#C59B43]/30 bg-white p-8 text-center text-sm text-[#647067]">
              {t.book.noRatings}
            </div>
          ) : (
            <div className="space-y-3">
              {bookReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-2xl border border-[#C59B43]/25 bg-white p-5 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-[#1B4332]">
                      {rev.userName}
                    </span>
                    <StarRating rating={rev.rating} />
                  </div>
                  <p className="text-sm text-[#2B372E] leading-relaxed">{rev.comment}</p>
                  <p className="text-[11px] text-[#7A827D]">
                    {new Date(rev.updatedAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* RELATED BOOKS */}
      {relatedBooks.length > 0 && (
        <section className="space-y-5">
          <h2 className="font-literary text-2xl font-bold text-[#1B4332]">
            {t.book.relatedTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedBooks.map((b) => (
              <BookCard key={b.id} book={b} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default function BookDetailsPage() {
  return (
    <Suspense fallback={<div className="p-16 text-center text-sm">Loading book...</div>}>
      <BookDetailsContent />
    </Suspense>
  );
}
