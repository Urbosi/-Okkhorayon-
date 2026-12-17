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
    const { bookId } = (await req.json()) as { bookId?: string };
    if (!bookId) {
      return NextResponse.json({ error: 'bookId is required.' }, { status: 400 });
    }

    const db = readDb();
    const existingIdx = db.favourites.findIndex(
      (f) => f.userId === session.userId && f.bookId === bookId
    );

    let saved = false;
    if (existingIdx >= 0) {
      db.favourites.splice(existingIdx, 1);
      saved = false;
    } else {
      db.favourites.push({
        id: `fav-${crypto.randomUUID()}`,
        userId: session.userId,
        bookId,
        createdAt: new Date().toISOString(),
      });
      saved = true;
    }

    writeDb(db);
    return NextResponse.json({
      saved,
      favourites: db.favourites.filter((f) => f.userId === session.userId),
    });
  } catch {
    return NextResponse.json({ error: 'Invalid payload.' }, { status: 400 });
  }
}
