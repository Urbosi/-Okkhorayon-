import { NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { requireAdmin } from '@/lib/admin-guard';
import { readDb, writeDb } from '@/lib/db';
import type { Book } from '@/types/library';

export async function POST(req: Request) {
  const guard = await requireAdmin();
  if (guard.error) return guard.error;

  try {
    const body = (await req.json()) as Partial<Book>;
    if (!body.titleBn?.trim() || !body.titleEn?.trim() || !body.authorId || !body.categoryId) {
      return NextResponse.json(
        { error: 'Bangla title, English title, author, and category are required.' },
        { status: 400 }
      );
    }

    const db = readDb();
    const id = `book-${crypto.randomUUID().slice(0, 8)}`;
    const slugBase = body.titleEn
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const newBook: Book = {
      id,
      slug: `${slugBase || id}-${Date.now().toString().slice(-4)}`,
      titleBn: body.titleBn.trim(),
      titleEn: body.titleEn.trim(),
      authorId: body.authorId,
      categoryId: body.categoryId,
      descriptionBn: body.descriptionBn?.trim() || 'বাংলা সাহিত্যের অনুমোদিত ডিজিটাল সংস্করণ।',
      descriptionEn: body.descriptionEn?.trim() || 'Permitted digital edition on Okkhorayon.',
      publicationInfoBn: body.publicationInfoBn?.trim() || 'অক্ষরায়ন ডিজিটাল সংস্করণ',
      publicationInfoEn: body.publicationInfoEn?.trim() || 'Okkhorayon Digital Edition',
      publishYear: body.publishYear ? Number(body.publishYear) : new Date().getFullYear(),
      pageCount: Math.max(1, Number(body.pageCount) || 5),
      coverUrl: body.coverUrl?.trim() || '/covers/gitanjali.svg',
      fileUrl: body.fileUrl?.trim() || '/books/gitanjali.pdf',
      fileFormat: body.fileFormat === 'epub' ? 'epub' : 'pdf',
      licenseType: body.licenseType || 'public_domain',
      copyrightHolder: body.copyrightHolder?.trim() || 'Public Domain',
      copyrightNotes: body.copyrightNotes?.trim() || '',
      canReadOnline: body.canReadOnline ?? true,
      canDownload: body.canDownload ?? true,
      isRecommended: body.isRecommended ?? false,
      isPopular: body.isPopular ?? false,
      viewsCount: 0,
      createdAt: new Date().toISOString(),
    };

    db.books.unshift(newBook);
    writeDb(db);
    return NextResponse.json({ book: newBook }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid book payload.' }, { status: 400 });
  }
}
