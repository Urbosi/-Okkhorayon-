import { NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { getSessionFromCookies } from '@/lib/auth';
import { readDb, writeDb } from '@/lib/db';

export async function POST(req: Request) {
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      bookId?: string;
      pageNumber?: number;
      epubCfi?: string;
      note?: string;
    };

    const bookId = body.bookId ?? '';
    const pageNumber = Math.max(1, Number(body.pageNumber) || 1);
    const note = (body.note ?? '').trim();

    if (!bookId) {
      return NextResponse.json({ error: 'bookId is required.' }, { status: 400 });
    }

    const db = readDb();
    const bookmark = {
      id: `bm-${crypto.randomUUID()}`,
      userId: session.userId,
      bookId,
      pageNumber,
      epubCfi: body.epubCfi,
      note: note || `Page ${pageNumber}`,
      createdAt: new Date().toISOString(),
    };
    db.bookmarks.push(bookmark);
    writeDb(db);

    return NextResponse.json({ bookmark }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid payload.' }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'Bookmark id required.' }, { status: 400 });
  }

  const db = readDb();
  const idx = db.bookmarks.findIndex(
    (b) => b.id === id && b.userId === session.userId
  );
  if (idx >= 0) {
    db.bookmarks.splice(idx, 1);
    writeDb(db);
  }
  return NextResponse.json({ ok: true });
}
