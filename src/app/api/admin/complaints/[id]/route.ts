import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin-guard';
import { readDb, writeDb } from '@/lib/db';
import type { ComplaintStatus } from '@/types/library';

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (guard.error) return guard.error;

  const { id } = await context.params;
  const { status } = (await req.json()) as { status?: ComplaintStatus };
  if (!status || !['pending', 'reviewing', 'resolved', 'dismissed'].includes(status)) {
    return NextResponse.json({ error: 'Invalid status.' }, { status: 400 });
  }

  const db = readDb();
  const complaint = db.copyrightComplaints.find((c) => c.id === id);
  if (!complaint) return NextResponse.json({ error: 'Complaint not found.' }, { status: 404 });

  complaint.status = status;
  writeDb(db);
  return NextResponse.json({ complaint });
}
