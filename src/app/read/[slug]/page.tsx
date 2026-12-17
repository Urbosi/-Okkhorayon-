'use client';

import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
  Minimize2,
  Trash2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useLibrary } from '@/context/LibraryContext';

type ReaderTheme = 'paper' | 'light' | 'dark';

function OnlineReaderContent() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;

  const {
    lang,
    t,
    books,
    loadingLibrary,
    user,
    bookmarks,
    readingHistory,
    openAuthModal,
    refreshAuth,
  } = useLibrary();

  const book = useMemo(
    () => books.find((b) => b.slug === slug || b.id === slug),
    [books, slug]
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const epubHostRef = useRef<HTMLDivElement>(null);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pdfDocRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const epubRenditionRef = useRef<any>(null);
  const currentCfiRef = useRef<string | undefined>(undefined);

  const savedHistoryPage = useMemo(() => {
    if (!book) return 1;
    const saved = readingHistory.find((h) => h.bookId === book.id);
    return saved && saved.currentPage >= 1 ? saved.currentPage : 1;
  }, [book, readingHistory]);

  const [pageOverride, setPageOverride] = useState<number | null>(null);
  const currentPage = pageOverride ?? savedHistoryPage;
  const setCurrentPage = (page: number) => setPageOverride(page);

  const [totalPages, setTotalPages] = useState(1);
  const [zoom, setZoom] = useState(1.1);
  const [theme, setTheme] = useState<ReaderTheme>('paper');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [loadingDoc, setLoadingDoc] = useState(true);
  const [docError, setDocError] = useState('');

  const [bookmarkNote, setBookmarkNote] = useState('');
  const [bookmarkToast, setBookmarkToast] = useState(false);
  const [progressSavedToast, setProgressSavedToast] = useState(false);

  const bookBookmarks = useMemo(
    () => (book ? bookmarks.filter((b) => b.bookId === book.id) : []),
    [bookmarks, book]
  );

  // Increment view count when book opens
  useEffect(() => {
    if (!book) return;
    fetch('/api/reading-progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        bookId: book.id,
        currentPage: savedHistoryPage,
        totalPages: book.pageCount,
        incrementView: true,
      }),
    }).catch(() => {});
    // Only trigger when book.id changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [book?.id]);

  // Save reading progress whenever page changes
  const persistProgress = useCallback(
    async (page: number, total: number, epubCfi?: string) => {
      if (!book || !user) return;
      await fetch('/api/reading-progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookId: book.id,
          currentPage: page,
          totalPages: total,
          epubCfi,
        }),
      });
      setProgressSavedToast(true);
      setTimeout(() => setProgressSavedToast(false), 1800);
      await refreshAuth();
    },
    [book, user, refreshAuth]
  );

  // Load PDF via PDF.js
  useEffect(() => {
    if (!book || !book.canReadOnline || book.fileFormat !== 'pdf') return;
    let cancelled = false;

    async function loadPdf() {
      setLoadingDoc(true);
      setDocError('');
      try {
        const pdfjsLib = await import('pdfjs-dist');
        pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

        const loadingTask = pdfjsLib.getDocument({ url: book!.fileUrl });
        const pdf = await loadingTask.promise;
        if (cancelled) return;

        pdfDocRef.current = pdf;
        setTotalPages(pdf.numPages);
        setLoadingDoc(false);
      } catch (err) {
        if (!cancelled) {
          console.error(err);
          setDocError(
            lang === 'bn'
              ? 'পিডিএফ ফাইল লোড করতে সমস্যা হয়েছে।'
              : 'Unable to load PDF document.'
          );
          setLoadingDoc(false);
        }
      }
    }

    loadPdf();
    return () => {
      cancelled = true;
    };
  }, [book, lang]);

  // Render active PDF page onto Canvas
  useEffect(() => {
    if (!book || book.fileFormat !== 'pdf' || !pdfDocRef.current || !canvasRef.current)
      return;
    let cancelled = false;

    async function renderPage() {
      const pdf = pdfDocRef.current;
      const safePage = Math.min(Math.max(1, currentPage), pdf.numPages);
      const page = await pdf.getPage(safePage);
      if (cancelled || !canvasRef.current) return;

      const viewport = page.getViewport({ scale: zoom * 1.3 });
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      if (!context) return;

      const outputScale = window.devicePixelRatio || 1;
      canvas.width = Math.floor(viewport.width * outputScale);
      canvas.height = Math.floor(viewport.height * outputScale);
      canvas.style.width = `${Math.floor(viewport.width)}px`;
      canvas.style.height = `${Math.floor(viewport.height)}px`;

      const transform =
        outputScale !== 1 ? [outputScale, 0, 0, outputScale, 0, 0] : undefined;

      await page.render({
        canvasContext: context,
        viewport,
        transform,
      }).promise;
    }

    renderPage();
    return () => {
      cancelled = true;
    };
  }, [book, currentPage, zoom, loadingDoc]);

  // Load EPUB via EPUB.js
  useEffect(() => {
    if (!book || !book.canReadOnline || book.fileFormat !== 'epub' || !epubHostRef.current)
      return;
    let destroyed = false;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let epubBook: any = null;

    async function loadEpub() {
      setLoadingDoc(true);
      setDocError('');
      try {
        const ePubModule = await import('epubjs');
        const ePub = ePubModule.default;
        if (destroyed || !epubHostRef.current) return;

        epubHostRef.current.innerHTML = '';
        epubBook = ePub(book!.fileUrl);
        const rendition = epubBook.renderTo(epubHostRef.current, {
          width: '100%',
          height: '620px',
          spread: 'none',
        });
        epubRenditionRef.current = rendition;

        const saved = readingHistory.find((h) => h.bookId === book!.id);
        await rendition.display(saved?.epubCfi || undefined);

        const spineLen = epubBook.spine?.length || book!.pageCount || 4;
        setTotalPages(spineLen);

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        rendition.on('relocated', (location: any) => {
          const cfi = location?.start?.cfi;
          const idx = (location?.start?.index ?? 0) + 1;
          currentCfiRef.current = cfi;
          setCurrentPage(idx);
        });

        setLoadingDoc(false);
      } catch (err) {
        console.error(err);
        if (!destroyed) {
          setDocError(
            lang === 'bn'
              ? 'ইপাব (EPUB) ফাইল লোড করতে সমস্যা হয়েছে।'
              : 'Unable to load EPUB document.'
          );
          setLoadingDoc(false);
        }
      }
    }

    loadEpub();
    return () => {
      destroyed = true;
      try {
        epubBook?.destroy();
      } catch {
        // ignore
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [book?.id, book?.fileFormat]);

  // Apply Zoom & Theme to EPUB rendition
  useEffect(() => {
    const rendition = epubRenditionRef.current;
    if (!rendition) return;
    const pct = Math.round(zoom * 100);
    rendition.themes.fontSize(`${pct}%`);
    if (theme === 'dark') {
      rendition.themes.override('color', '#E5E7EB');
      rendition.themes.override('background', '#18201B');
    } else if (theme === 'paper') {
      rendition.themes.override('color', '#1C241E');
      rendition.themes.override('background', '#FAF6EE');
    } else {
      rendition.themes.override('color', '#111827');
      rendition.themes.override('background', '#FFFFFF');
    }
  }, [zoom, theme, loadingDoc]);

  // Fullscreen listener
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  if (loadingLibrary) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center text-sm text-[#525E55]">
        {lang === 'bn' ? 'বই লোড হচ্ছে...' : 'Loading book...'}
      </div>
    );
  }

  if (!book) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <p className="text-lg font-semibold text-[#1B4332]">
          {lang === 'bn' ? 'বইটি পাওয়া যায়নি।' : 'Book not found.'}
        </p>
      </div>
    );
  }

  if (!book.canReadOnline) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
        <p className="text-lg font-semibold text-[#7C1D26]">{t.reader.permissionError}</p>
        <Link
          href={`/books/${book.slug}`}
          className="inline-block rounded-xl bg-[#1B4332] px-5 py-2.5 text-sm font-semibold text-white"
        >
          {t.reader.backToBook}
        </Link>
      </div>
    );
  }

  async function goPrev() {
    if (book!.fileFormat === 'epub' && epubRenditionRef.current) {
      await epubRenditionRef.current.prev();
      persistProgress(Math.max(1, currentPage - 1), totalPages, currentCfiRef.current);
      return;
    }
    const next = Math.max(1, currentPage - 1);
    setCurrentPage(next);
    persistProgress(next, totalPages);
  }

  async function goNext() {
    if (book!.fileFormat === 'epub' && epubRenditionRef.current) {
      await epubRenditionRef.current.next();
      persistProgress(Math.min(totalPages, currentPage + 1), totalPages, currentCfiRef.current);
      return;
    }
    const next = Math.min(totalPages, currentPage + 1);
    setCurrentPage(next);
    persistProgress(next, totalPages);
  }

  async function toggleFullscreen() {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      await containerRef.current.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  }

  async function handleBookmark() {
    if (!user) {
      openAuthModal('login');
      return;
    }
    const res = await fetch('/api/bookmarks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        bookId: book!.id,
        pageNumber: currentPage,
        epubCfi: currentCfiRef.current,
        note: bookmarkNote.trim() || `${book!.titleBn} — ${t.reader.page} ${currentPage}`,
      }),
    });
    if (res.ok) {
      setBookmarkNote('');
      setBookmarkToast(true);
      setTimeout(() => setBookmarkToast(false), 2000);
      await refreshAuth();
    }
  }

  async function handleDeleteBookmark(id: string) {
    await fetch(`/api/bookmarks?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    await refreshAuth();
  }

  function jumpToBookmark(pageNumber: number, epubCfi?: string) {
    if (book!.fileFormat === 'epub' && epubRenditionRef.current && epubCfi) {
      epubRenditionRef.current.display(epubCfi);
    } else {
      setCurrentPage(Math.min(Math.max(1, pageNumber), totalPages));
    }
  }

  const themeBg =
    theme === 'dark'
      ? 'bg-[#111714] text-[#E5E7EB]'
      : theme === 'paper'
      ? 'bg-[#F4ECD8] text-[#1C241E]'
      : 'bg-[#F3F4F6] text-[#111827]';

  return (
    <div ref={containerRef} className={`min-h-screen flex flex-col ${themeBg}`}>
      {/* Reader Control Bar */}
      <div className="sticky top-16 z-30 border-b border-[#C59B43]/30 bg-[#1B4332] text-white px-4 py-3 shadow-md">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-3">
          {/* Left: Back & Book Title */}
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href={`/books/${book.slug}`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold hover:bg-white/20 transition shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.reader.backToBook}</span>
            </Link>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-bold font-bengali-serif truncate">
                {book.titleBn}
              </h1>
              <p className="text-[11px] text-[#E5C687] truncate">
                {lang === 'bn' ? book.author.nameBn : book.author.nameEn} •{' '}
                {book.fileFormat.toUpperCase()}
              </p>
            </div>
          </div>

          {/* Center: Page Navigation */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              disabled={book.fileFormat === 'pdf' && currentPage <= 1}
              className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-semibold hover:bg-white/20 disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden md:inline">{t.reader.prevPage}</span>
            </button>

            <span className="rounded-lg bg-[#122E22] px-3 py-1.5 text-xs font-semibold text-[#E5C687]">
              {t.reader.page} {currentPage} / {totalPages}
            </span>

            <button
              type="button"
              onClick={goNext}
              disabled={book.fileFormat === 'pdf' && currentPage >= totalPages}
              className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-semibold hover:bg-white/20 disabled:opacity-40 cursor-pointer"
            >
              <span className="hidden md:inline">{t.reader.nextPage}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right: Zoom, Theme, Bookmark, Fullscreen, Download */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
              title={t.reader.zoomOut}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs font-semibold w-11 text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.2, Number((z + 0.15).toFixed(2))))}
              title={t.reader.zoomIn}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>

            {/* Theme Pills */}
            <div className="hidden sm:flex items-center gap-1 ml-1 bg-[#122E22] p-1 rounded-lg">
              {(['paper', 'light', 'dark'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setTheme(mode)}
                  className={`px-2 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                    theme === mode
                      ? 'bg-[#C59B43] text-[#122E22]'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {mode === 'paper'
                    ? t.reader.themePaper
                    : mode === 'light'
                    ? t.reader.themeLight
                    : t.reader.themeDark}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleBookmark}
              title={t.reader.bookmarkPage}
              className="inline-flex items-center gap-1 rounded-lg bg-[#7C1D26] px-2.5 py-1.5 text-xs font-semibold hover:bg-[#9E2A35] cursor-pointer"
            >
              {bookmarkToast ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
              <span className="hidden xl:inline">{t.reader.bookmarkPage}</span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              title={isFullscreen ? t.reader.exitFullscreen : t.reader.fullscreen}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>

            {book.canDownload && (
              <a
                href={book.fileUrl}
                download
                title={t.book.download}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20"
              >
                <Download className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Main Reader Area + Bookmarks Sidebar */}
      <div className="flex-1 mx-auto w-full max-w-7xl px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-9 flex flex-col items-center">
          {progressSavedToast && (
            <div className="mb-3 rounded-full bg-[#1B4332] px-4 py-1 text-xs font-semibold text-[#E5C687]">
              {t.reader.progressSaved}
            </div>
          )}

          {docError && (
            <div className="w-full rounded-2xl bg-[#7C1D26]/10 border border-[#7C1D26]/30 p-6 text-center text-sm text-[#7C1D26]">
              {docError}
            </div>
          )}

          {book.fileFormat === 'pdf' ? (
            <div className="w-full overflow-x-auto flex justify-center">
              <div className="rounded-xl shadow-2xl border border-[#C59B43]/30 bg-white overflow-hidden">
                {loadingDoc && (
                  <div className="p-16 text-sm text-[#525E55]">
                    {lang === 'bn' ? 'বই লোড হচ্ছে...' : 'Loading PDF...'}
                  </div>
                )}
                <canvas
                  ref={canvasRef}
                  className={theme === 'dark' ? 'invert hue-rotate-180' : ''}
                />
              </div>
            </div>
          ) : (
            <div className="w-full rounded-2xl border border-[#C59B43]/35 shadow-xl overflow-hidden bg-white">
              {loadingDoc && (
                <div className="p-16 text-center text-sm text-[#525E55]">
                  {lang === 'bn' ? 'ইপাব লোড হচ্ছে...' : 'Loading EPUB...'}
                </div>
              )}
              <div ref={epubHostRef} className="w-full min-h-[620px]" />
            </div>
          )}
        </div>

        {/* Bookmarks & Note Sidebar */}
        <aside className="lg:col-span-3 space-y-4">
          <div className="rounded-2xl border border-[#C59B43]/35 bg-white text-[#1C241E] p-4 space-y-3 shadow-xs">
            <h2 className="text-sm font-bold text-[#1B4332] flex items-center gap-1.5">
              <Bookmark className="w-4 h-4 text-[#7C1D26]" />
              <span>{t.reader.savedBookmarks}</span>
            </h2>

            <div className="space-y-2">
              <input
                type="text"
                value={bookmarkNote}
                onChange={(e) => setBookmarkNote(e.target.value)}
                placeholder={lang === 'bn' ? 'বুকমার্ক নোট (ঐচ্ছিক)' : 'Bookmark note (optional)'}
                className="w-full rounded-lg border border-[#D8CEB8] px-3 py-1.5 text-xs"
              />
              <button
                type="button"
                onClick={handleBookmark}
                className="w-full rounded-lg bg-[#1B4332] py-1.5 text-xs font-semibold text-white hover:bg-[#122E22] cursor-pointer"
              >
                {t.reader.bookmarkPage} ({t.reader.page} {currentPage})
              </button>
            </div>

            {!user ? (
              <p className="text-xs text-[#647067]">
                {lang === 'bn'
                  ? 'বুকমার্ক ও পড়ার অগ্রগতি সংরক্ষণে লগইন করুন।'
                  : 'Sign in to sync bookmarks and reading progress.'}
              </p>
            ) : bookBookmarks.length === 0 ? (
              <p className="text-xs text-[#647067]">
                {lang === 'bn' ? 'এখনো কোনো বুকমার্ক নেই।' : 'No bookmarks yet.'}
              </p>
            ) : (
              <ul className="space-y-2 max-h-80 overflow-y-auto">
                {bookBookmarks.map((bm) => (
                  <li
                    key={bm.id}
                    className="flex items-start justify-between gap-2 rounded-xl bg-[#FAF6EE] p-2.5 text-xs border border-[#E5DEC9]"
                  >
                    <button
                      type="button"
                      onClick={() => jumpToBookmark(bm.pageNumber, bm.epubCfi)}
                      className="text-left flex-1 cursor-pointer"
                    >
                      <span className="font-bold text-[#7C1D26] block">
                        {t.reader.page} {bm.pageNumber}
                      </span>
                      <span className="text-[#2B372E] line-clamp-2">{bm.note}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteBookmark(bm.id)}
                      className="text-[#647067] hover:text-[#7C1D26] p-1 cursor-pointer"
                      aria-label="Delete bookmark"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function OnlineReaderPage() {
  return (
    <Suspense fallback={<div className="p-16 text-center text-sm">Loading reader...</div>}>
      <OnlineReaderContent />
    </Suspense>
  );
}
