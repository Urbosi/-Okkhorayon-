import { NextResponse } from 'next/server';
import { getSessionFromCookies } from '@/lib/auth';
import { readDb } from '@/lib/db';

export async function requireAdmin() {
  const session = await getSessionFromCookies();
  if (!session) {
    return {
      error: NextResponse.json({ error: 'Authentication required.' }, { status: 401 }),
      session: null,
    };
  }
  const db = readDb();
  const user = db.users.find((u) => u.id === session.userId);
  if (!user || user.role !== 'admin') {
    return {
      error: NextResponse.json({ error: 'Admin privileges required.' }, { status: 403 }),
      session: null,
    };
  }
  return { error: null, session };
}
