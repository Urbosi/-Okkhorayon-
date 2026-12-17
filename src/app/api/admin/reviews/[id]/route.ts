import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin-guard';
import { readDb, writeDb } from '@/lib/db';

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (guard.error) return guard.error;

  const { id } = await context.params;
  const body = (await req.json()) as { isApproved?: boolean; isFlagged?: boolean };
  const db = readDb();
  const review = db.reviews.find((r) => r.id === id);
  if (!review) return NextResponse.json({ error: 'Review not found.' }, { status: 404 });

  if (typeof body.isApproved === 'boolean') review.isApproved = body.isApproved;
  if (typeof body.isFlagged === 'boolean') review.isFlagged = body.isFlagged;
  writeDb(db);

  return NextResponse.json({ review });
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (guard.error) return guard.error;

  const { id } = await context.params;
  const db = readDb();
  db.reviews = db.reviews.filter((r) => r.id !== id);
  writeDb(db);
  return NextResponse.json({ ok: true });
}
