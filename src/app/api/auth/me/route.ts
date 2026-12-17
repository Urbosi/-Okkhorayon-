import { NextResponse } from 'next/server';
import { getSessionFromCookies } from '@/lib/auth';
import { readDb, sanitizeUser } from '@/lib/db';

export async function GET() {
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json({
      user: null,
      favourites: [],
      readingHistory: [],
      bookmarks: [],
      myReviews: [],
    });
  }

  const db = readDb();
  const user = db.users.find((u) => u.id === session.userId);
  if (!user) {
    return NextResponse.json({
      user: null,
      favourites: [],
      readingHistory: [],
      bookmarks: [],
      myReviews: [],
    });
  }

  return NextResponse.json({
    user: sanitizeUser(user),
    favourites: db.favourites.filter((f) => f.userId === user.id),
    readingHistory: db.readingHistory
      .filter((h) => h.userId === user.id)
      .sort((a, b) => b.lastReadAt.localeCompare(a.lastReadAt)),
    bookmarks: db.bookmarks
      .filter((b) => b.userId === user.id)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    myReviews: db.reviews
      .filter((r) => r.userId === user.id)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
  });
}
