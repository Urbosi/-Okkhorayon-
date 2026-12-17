import fs from 'node:fs';
import path from 'node:path';
import type { BookWithMeta, LibraryDatabase, UserProfile } from '@/types/library';
import {
  SEED_AUTHORS,
  SEED_BOOKS,
  SEED_CATEGORIES,
  SEED_COMPLAINTS,
  SEED_REVIEWS,
} from '@/lib/seed-data';
import { hashPassword } from '@/lib/auth';

const DATA_DIR = path.join(process.cwd(), '.data');
const DB_FILE = path.join(DATA_DIR, 'okkhorayon-db.json');

function createInitialDb(): LibraryDatabase {
  return {
    users: [
      {
        id: 'user-reader-1',
        fullName: 'তানজিনা আক্তার (Tanjina Akter)',
        email: 'reader@okkhorayon.org',
        role: 'reader',
        passwordHash: hashPassword('Reader@123'),
        createdAt: '2026-10-01T08:00:00Z',
      },
      {
        id: 'user-reader-2',
        fullName: 'রাফিউল করিম (Rafiul Karim)',
        email: 'rafiul@okkhorayon.org',
        role: 'reader',
        passwordHash: hashPassword('Reader@123'),
        createdAt: '2026-10-02T08:00:00Z',
      },
      {
        id: 'user-admin-1',
        fullName: 'অক্ষরায়ন সম্পাদক (Admin)',
        email: 'admin@okkhorayon.org',
        role: 'admin',
        passwordHash: hashPassword('Admin@123'),
        createdAt: '2026-10-01T07:00:00Z',
      },
    ],
    categories: SEED_CATEGORIES,
    authors: SEED_AUTHORS,
    books: SEED_BOOKS,
    favourites: [
      {
        id: 'fav-seed-1',
        userId: 'user-reader-1',
        bookId: 'book-gitanjali',
        createdAt: '2026-12-01T14:25:00Z',
      },
      {
        id: 'fav-seed-2',
        userId: 'user-reader-1',
        bookId: 'book-pather-panchali',
        createdAt: '2026-12-02T10:15:00Z',
      },
    ],
    readingHistory: [
      {
        id: 'hist-seed-1',
        userId: 'user-reader-1',
        bookId: 'book-gitanjali',
        currentPage: 2,
        totalPages: 6,
        progressPercent: 33,
        lastReadAt: '2026-12-14T15:00:00Z',
      },
    ],
    bookmarks: [
      {
        id: 'bm-seed-1',
        userId: 'user-reader-1',
        bookId: 'book-gitanjali',
        pageNumber: 2,
        note: 'চিত্ত যেথা ভয়শূন্য — প্রথম পাঠ',
        createdAt: '2026-12-14T15:05:00Z',
      },
    ],
    reviews: SEED_REVIEWS,
    copyrightComplaints: SEED_COMPLAINTS,
  };
}

export function readDb(): LibraryDatabase {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    const initial = createInitialDb();
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  const raw = fs.readFileSync(DB_FILE, 'utf8');
  const db = JSON.parse(raw) as LibraryDatabase & { seedVersion?: number };

  if ((db.seedVersion ?? 1) < 2) {
    const authorIds = new Set(db.authors.map((a) => a.id));
    for (const author of SEED_AUTHORS) {
      if (!authorIds.has(author.id)) db.authors.push(author);
    }
    const categoryIds = new Set(db.categories.map((c) => c.id));
    for (const cat of SEED_CATEGORIES) {
      if (!categoryIds.has(cat.id)) db.categories.push(cat);
    }
    const bookIds = new Set(db.books.map((b) => b.id));
    for (const book of SEED_BOOKS) {
      if (!bookIds.has(book.id)) db.books.push(book);
    }
    const reviewIds = new Set(db.reviews.map((r) => r.id));
    for (const rev of SEED_REVIEWS) {
      if (!reviewIds.has(rev.id)) db.reviews.push(rev);
    }
    db.seedVersion = 2;
    writeDb(db);
  }

  return db;
}

export function writeDb(db: LibraryDatabase): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(db, null, 2), 'utf8');
  fs.renameSync(tmpFile, DB_FILE);
}

export function sanitizeUser(user: LibraryDatabase['users'][number]): UserProfile {
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  };
}

export function enrichBooks(db: LibraryDatabase): BookWithMeta[] {
  const authorMap = new Map(db.authors.map((a) => [a.id, a]));
  const categoryMap = new Map(db.categories.map((c) => [c.id, c]));

  return db.books
    .filter((b) => b.canReadOnline)
    .map((book) => {
      const bookReviews = db.reviews.filter(
        (r) => r.bookId === book.id && r.isApproved
      );
      const ratingsCount = bookReviews.length;
      const averageRating =
        ratingsCount > 0
          ? Number(
              (
                bookReviews.reduce((acc, r) => acc + r.rating, 0) / ratingsCount
              ).toFixed(1)
            )
          : 0;

      return {
        ...book,
        author: authorMap.get(book.authorId) || db.authors[0],
        category: categoryMap.get(book.categoryId) || db.categories[0],
        averageRating,
        ratingsCount,
      };
    });
}

const BLOCKED_SPAM_PATTERNS = [
  /https?:\/\/\S+/i,
  /\b(casino|viagra|crypto\s*giveaway|free\s*money|click\s*here)\b/i,
  /(.)\1{9,}/, // 10+ repeated chars
];

export function moderateReviewText(comment: string): {
  ok: boolean;
  reason?: string;
} {
  const trimmed = comment.trim();
  if (trimmed.length > 1500) {
    return { ok: false, reason: 'Review must be under 1500 characters.' };
  }
  for (const pattern of BLOCKED_SPAM_PATTERNS) {
    if (pattern.test(trimmed)) {
      return {
        ok: false,
        reason: 'Review contains disallowed links or spam patterns.',
      };
    }
  }
  return { ok: true };
}
