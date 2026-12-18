import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/mockDb';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const numericId = Number(id);

  if (Number.isNaN(numericId)) {
    return NextResponse.json(
      { success: false, message: 'รหัสคำร้อง (id) ต้องเป็นตัวเลข' },
      { status: 400 }
    );
  }

  const item = db.getById(numericId);
  if (!item) {
    return NextResponse.json(
      { success: false, message: `ไม่พบข้อมูลคำร้องรหัส ${id}` },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, data: item }, { status: 200 });
}