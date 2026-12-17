import { NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { requireAdmin } from '@/lib/admin-guard';
import { readDb, writeDb } from '@/lib/db';
import type { Author } from '@/types/library';

export async function POST(req: Request) {
  const guard = await requireAdmin();
  if (guard.error) return guard.error;

  const body = (await req.json()) as Partial<Author>;
  if (!body.nameBn?.trim() || !body.nameEn?.trim()) {
    return NextResponse.json(
      { error: 'Author name in Bangla and English is required.' },
      { status: 400 }
    );
  }

  const db = readDb();
  const id = `auth-${crypto.randomUUID().slice(0, 8)}`;
  const slugBase = body.nameEn
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  const newAuthor: Author = {
    id,
    slug: `${slugBase || id}-${Date.now().toString().slice(-3)}`,
    nameBn: body.nameBn.trim(),
    nameEn: body.nameEn.trim(),
    bioBn: body.bioBn?.trim() || 'বাংলা সাহিত্যের বিশিষ্ট লেখক।',
    bioEn: body.bioEn?.trim() || 'Renowned Bengali author and literary figure.',
    birthYear: body.birthYear ? Number(body.birthYear) : null,
    deathYear: body.deathYear ? Number(body.deathYear) : null,
    periodBn: body.periodBn?.trim() || 'আধুনিক যুগ',
    periodEn: body.periodEn?.trim() || 'Modern Era',
    regionBn: body.regionBn?.trim() || 'বাংলাদেশ ও পশ্চিমবঙ্গ',
    regionEn: body.regionEn?.trim() || 'Bengal',
    photoUrl: body.photoUrl?.trim() || '/authors/okkhorayon-board.svg',
    notableWorksBn: body.notableWorksBn || [],
    notableWorksEn: body.notableWorksEn || [],
  };

  db.authors.push(newAuthor);
  writeDb(db);
  return NextResponse.json({ author: newAuthor }, { status: 201 });
}
