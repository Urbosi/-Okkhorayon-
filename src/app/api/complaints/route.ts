import { NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { readDb, writeDb } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      bookId?: string | null;
      reporterName?: string;
      reporterEmail?: string;
      reason?: string;
      details?: string;
    };

    const reporterName = (body.reporterName ?? '').trim();
    const reporterEmail = (body.reporterEmail ?? '').trim();
    const reason = (body.reason ?? '').trim();
    const details = (body.details ?? '').trim();

    if (!reporterName || !reporterEmail || !reason || !details) {
      return NextResponse.json(
        { error: 'All fields are required to file a copyright inquiry.' },
        { status: 400 }
      );
    }

    const db = readDb();
    const book = body.bookId
      ? db.books.find((b) => b.id === body.bookId)
      : undefined;

    const complaint = {
      id: `cmp-${crypto.randomUUID()}`,
      bookId: book?.id ?? null,
      bookTitle: book ? `${book.titleBn} (${book.titleEn})` : undefined,
      reporterName,
      reporterEmail,
      reason,
      details,
      status: 'pending' as const,
      createdAt: new Date().toISOString(),
    };

    db.copyrightComplaints.unshift(complaint);
    writeDb(db);

    return NextResponse.json({ complaint }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid payload.' }, { status: 400 });
  }
}
