import { NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { getSessionFromCookies } from '@/lib/auth';
import { readDb, writeDb } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      bookId?: string;
      currentPage?: number;
      totalPages?: number;
      epubCfi?: string;
      incrementView?: boolean;
    };

    const bookId = body.bookId ?? '';
    if (!bookId) {
      return NextResponse.json({ error: 'bookId required.' }, { status: 400 });
    }

    const db = readDb();
    const book = db.books.find((b) => b.id === bookId);
    if (!book) {
      return NextResponse.json({ error: 'Book not found.' }, { status: 404 });
    }

    if (body.incrementView) {
      book.viewsCount += 1;
    }

    const session = await getSessionFromCookies();
    let historyItem = null;

    if (session) {
      const currentPage = Math.max(1, Number(body.currentPage) || 1);
      const totalPages = Math.max(1, Number(body.totalPages) || book.pageCount || 1);
      const progressPercent = Math.min(
        100,
        Math.round((currentPage / totalPages) * 100)
      );
      const now = new Date().toISOString();

      const existing = db.readingHistory.find(
        (h) => h.userId === session.userId && h.bookId === bookId
      );
      if (existing) {
        existing.currentPage = currentPage;
        existing.totalPages = totalPages;
        existing.progressPercent = progressPercent;
        if (body.epubCfi) existing.epubCfi = body.epubCfi;
        existing.lastReadAt = now;
        historyItem = existing;
      } else {
        historyItem = {
          id: `hist-${crypto.randomUUID()}`,
          userId: session.userId,
          bookId,
          currentPage,
          totalPages,
          progressPercent,
          epubCfi: body.epubCfi,
          lastReadAt: now,
        };
        db.readingHistory.push(historyItem);
      }
    }

    writeDb(db);
    return NextResponse.json({ ok: true, historyItem });
  } catch {
    return NextResponse.json({ error: 'Invalid payload.' }, { status: 400 });
  }
}
