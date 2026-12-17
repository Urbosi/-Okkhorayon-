import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin-guard';
import { readDb, writeDb } from '@/lib/db';
import type { Author } from '@/types/library';

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (guard.error) return guard.error;

  const { id } = await context.params;
  const body = (await req.json()) as Partial<Author>;
  const db = readDb();
  const idx = db.authors.findIndex((a) => a.id === id);
  if (idx < 0) return NextResponse.json({ error: 'Author not found.' }, { status: 404 });

  db.authors[idx] = { ...db.authors[idx], ...body, id };
  writeDb(db);
  return NextResponse.json({ author: db.authors[idx] });
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (guard.error) return guard.error;

  const { id } = await context.params;
  const db = readDb();
  if (db.books.some((b) => b.authorId === id)) {
    return NextResponse.json(
      { error: 'Cannot delete an author who still has books in the library.' },
      { status: 409 }
    );
  }
  db.authors = db.authors.filter((a) => a.id !== id);
  writeDb(db);
  return NextResponse.json({ ok: true });
}
