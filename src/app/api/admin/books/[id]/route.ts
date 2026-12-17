import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin-guard';
import { readDb, writeDb } from '@/lib/db';
import type { Book } from '@/types/library';

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (guard.error) return guard.error;

  const { id } = await context.params;
  const body = (await req.json()) as Partial<Book>;
  const db = readDb();
  const idx = db.books.findIndex((b) => b.id === id);
  if (idx < 0) {
    return NextResponse.json({ error: 'Book not found.' }, { status: 404 });
  }

  db.books[idx] = { ...db.books[idx], ...body, id };
  writeDb(db);
  return NextResponse.json({ book: db.books[idx] });
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (guard.error) return guard.error;

  const { id } = await context.params;
  const db = readDb();
  const idx = db.books.findIndex((b) => b.id === id);
  if (idx < 0) {
    return NextResponse.json({ error: 'Book not found.' }, { status: 404 });
  }

  db.books.splice(idx, 1);
  db.favourites = db.favourites.filter((f) => f.bookId !== id);
  db.bookmarks = db.bookmarks.filter((b) => b.bookId !== id);
  db.readingHistory = db.readingHistory.filter((h) => h.bookId !== id);
  db.reviews = db.reviews.filter((r) => r.bookId !== id);
  writeDb(db);

  return NextResponse.json({ ok: true });
}
