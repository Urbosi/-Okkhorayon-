import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin-guard';
import { readDb, writeDb } from '@/lib/db';
import type { Category } from '@/types/library';

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (guard.error) return guard.error;

  const { id } = await context.params;
  const body = (await req.json()) as Partial<Category>;
  const db = readDb();
  const idx = db.categories.findIndex((c) => c.id === id);
  if (idx < 0) return NextResponse.json({ error: 'Category not found.' }, { status: 404 });

  db.categories[idx] = { ...db.categories[idx], ...body, id };
  writeDb(db);
  return NextResponse.json({ category: db.categories[idx] });
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (guard.error) return guard.error;

  const { id } = await context.params;
  const db = readDb();
  if (db.books.some((b) => b.categoryId === id)) {
    return NextResponse.json(
      { error: 'Cannot delete a category that still contains books.' },
      { status: 409 }
    );
  }
  db.categories = db.categories.filter((c) => c.id !== id);
  writeDb(db);
  return NextResponse.json({ ok: true });
}
