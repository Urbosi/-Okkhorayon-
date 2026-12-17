'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type {
  Author,
  BookmarkItem,
  BookWithMeta,
  Category,
  FavouriteItem,
  Language,
  ReadingHistoryItem,
  Review,
  UserProfile,
} from '@/types/library';
import { TRANSLATIONS } from '@/lib/i18n';

interface LibraryContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (typeof TRANSLATIONS)['bn'] | (typeof TRANSLATIONS)['en'];
  books: BookWithMeta[];
  authors: Author[];
  categories: Category[];
  reviews: Review[];
  loadingLibrary: boolean;
  user: UserProfile | null;
  favourites: FavouriteItem[];
  readingHistory: ReadingHistoryItem[];
  bookmarks: BookmarkItem[];
  myReviews: Review[];
  loadingAuth: boolean;
  authModalMode: 'login' | 'register' | null;
  openAuthModal: (mode: 'login' | 'register') => void;
  closeAuthModal: () => void;
  refreshLibrary: () => Promise<void>;
  refreshAuth: () => Promise<void>;
  logout: () => Promise<void>;
  toggleFavourite: (bookId: string) => Promise<boolean>;
  isFavourite: (bookId: string) => boolean;
}

const LibraryContext = createContext<LibraryContextValue | null>(null);

export function LibraryProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>('bn');
  const [books, setBooks] = useState<BookWithMeta[]>([]);
  const [authors, setAuthors] = useState<Author[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loadingLibrary, setLoadingLibrary] = useState(true);

  const [user, setUser] = useState<UserProfile | null>(null);
  const [favourites, setFavourites] = useState<FavouriteItem[]>([]);
  const [readingHistory, setReadingHistory] = useState<ReadingHistoryItem[]>([]);
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);
  const [myReviews, setMyReviews] = useState<Review[]>([]);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register' | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem('okkhorayon_lang');
        if (saved === 'en' || saved === 'bn') {
          setLangState(saved);
        }
      } catch {
        // ignore storage errors
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem('okkhorayon_lang', next);
    } catch {
      // ignore
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'bn' ? 'en' : 'bn');
  }, [lang, setLang]);

  const refreshLibrary = useCallback(async () => {
    try {
      const res = await fetch('/api/library', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        setBooks(data.books || []);
        setAuthors(data.authors || []);
        setCategories(data.categories || []);
        setReviews(data.reviews || []);
      }
    } finally {
      setLoadingLibrary(false);
    }
  }, []);

  const refreshAuth = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/me', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user || null);
        setFavourites(data.favourites || []);
        setReadingHistory(data.readingHistory || []);
        setBookmarks(data.bookmarks || []);
        setMyReviews(data.myReviews || []);
      }
    } finally {
      setLoadingAuth(false);
    }
  }, []);

  useEffect(() => {
    refreshLibrary();
    refreshAuth();
  }, [refreshLibrary, refreshAuth]);

  const logout = useCallback(async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    setFavourites([]);
    setReadingHistory([]);
    setBookmarks([]);
    setMyReviews([]);
  }, []);

  const toggleFavourite = useCallback(
    async (bookId: string): Promise<boolean> => {
      if (!user) {
        setAuthModalMode('login');
        return false;
      }
      const res = await fetch('/api/favourites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookId }),
      });
      if (res.ok) {
        const data = await res.json();
        setFavourites(data.favourites || []);
        return Boolean(data.saved);
      }
      return false;
    },
    [user]
  );

  const isFavourite = useCallback(
    (bookId: string) => favourites.some((f) => f.bookId === bookId),
    [favourites]
  );

  return (
    <LibraryContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t: TRANSLATIONS[lang],
        books,
        authors,
        categories,
        reviews,
        loadingLibrary,
        user,
        favourites,
        readingHistory,
        bookmarks,
        myReviews,
        loadingAuth,
        authModalMode,
        openAuthModal: (mode) => setAuthModalMode(mode),
        closeAuthModal: () => setAuthModalMode(null),
        refreshLibrary,
        refreshAuth,
        logout,
        toggleFavourite,
        isFavourite,
      }}
    >
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  const ctx = useContext(LibraryContext);
  if (!ctx) {
    throw new Error('useLibrary must be used within LibraryProvider');
  }
  return ctx;
}
