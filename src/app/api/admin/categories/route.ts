import { NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { requireAdmin } from '@/lib/admin-guard';
import { readDb, writeDb } from '@/lib/db';
import type { Category } from '@/types/library';

export async function POST(req: Request) {
  const guard = await requireAdmin();
  if (guard.error) return guard.error;

  const body = (await req.json()) as Partial<Category>;
  if (!body.nameBn?.trim() || !body.nameEn?.trim()) {
    return NextResponse.json(
      { error: 'Category name in Bangla and English is required.' },
      { status: 400 }
    );
  }

  const db = readDb();
  const id = `cat-${crypto.randomUUID().slice(0, 8)}`;
  const slugBase = body.nameEn
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  const newCat: Category = {
    id,
    slug: `${slugBase || id}-${Date.now().toString().slice(-3)}`,
    nameBn: body.nameBn.trim(),
    nameEn: body.nameEn.trim(),
    descriptionBn: body.descriptionBn?.trim() || '',
    descriptionEn: body.descriptionEn?.trim() || '',
    icon: body.icon || 'BookOpen',
  };

  db.categories.push(newCat);
  writeDb(db);
  return NextResponse.json({ category: newCat }, { status: 201 });
}
