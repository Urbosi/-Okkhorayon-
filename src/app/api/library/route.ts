import { connection, NextResponse } from 'next/server';
import { enrichBooks, readDb } from '@/lib/db';

export async function GET() {
  await connection();
  const db = readDb();
  const books = enrichBooks(db);
  const approvedReviews = db.reviews.filter((r) => r.isApproved);

  return NextResponse.json({
    books,
    authors: db.authors,
    categories: db.categories,
    reviews: approvedReviews,
  });
}
