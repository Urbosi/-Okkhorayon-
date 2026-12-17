import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin-guard';
import { readDb, sanitizeUser } from '@/lib/db';

export async function GET() {
  const guard = await requireAdmin();
  if (guard.error) return guard.error;

  const db = readDb();
  const totalViews = db.books.reduce((sum, b) => sum + b.viewsCount, 0);

  return NextResponse.json({
    stats: {
      totalBooks: db.books.length,
      totalAuthors: db.authors.length,
      totalCategories: db.categories.length,
      totalUsers: db.users.length,
      totalReviews: db.reviews.length,
      totalFavourites: db.favourites.length,
      totalViews,
      pendingComplaints: db.copyrightComplaints.filter((c) => c.status === 'pending').length,
    },
    books: db.books,
    authors: db.authors,
    categories: db.categories,
    users: db.users.map(sanitizeUser),
    reviews: db.reviews,
    complaints: db.copyrightComplaints,
  });
}
