import { NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { getSessionFromCookies } from '@/lib/auth';
import { moderateReviewText, readDb, writeDb } from '@/lib/db';

export async function POST(req: Request) {
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: 'Please sign in to submit a review.' }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      bookId?: string;
      rating?: number;
      comment?: string;
    };

    const bookId = body.bookId ?? '';
    const rating = Number(body.rating);
    const comment = (body.comment ?? '').trim();

    if (!bookId || !Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: 'Please provide a valid book and rating between 1 and 5.' },
        { status: 400 }
      );
    }

    const mod = moderateReviewText(comment);
    if (!mod.ok) {
      return NextResponse.json({ error: mod.reason }, { status: 400 });
    }

    const db = readDb();
    const user = db.users.find((u) => u.id === session.userId);
    if (!user) {
      return NextResponse.json({ error: 'User not found.' }, { status: 404 });
    }

    const now = new Date().toISOString();
    const existing = db.reviews.find(
      (r) => r.userId === user.id && r.bookId === bookId
    );

    if (existing) {
      existing.rating = rating;
      existing.comment = comment;
      existing.updatedAt = now;
      existing.isApproved = true;
      writeDb(db);
      return NextResponse.json({ review: existing, updated: true });
    }

    const newReview = {
      id: `rev-${crypto.randomUUID()}`,
      userId: user.id,
      userName: user.fullName,
      bookId,
      rating,
      comment,
      isFlagged: false,
      isApproved: true,
      createdAt: now,
      updatedAt: now,
    };
    db.reviews.push(newReview);
    writeDb(db);

    return NextResponse.json({ review: newReview, updated: false }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid payload.' }, { status: 400 });
  }
}
