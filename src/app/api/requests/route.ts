import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/mockDb';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const status = searchParams.get('status');
  const serviceType = searchParams.get('service_type');

  let data = db.getAll();

  if (status) {
    data = data.filter((item) => item.status === status);
  }
  if (serviceType) {
    data = data.filter((item) => item.service_type === serviceType);
  }

  return NextResponse.json(
    { success: true, total: data.length, data },
    { status: 200 }
  );
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const requiredFields = [
      'requester_id',
      'full_name',
      'department',
      'email',
      'phone',
      'service_type',
      'subject',
      'description',
      'location',
    ];

    const missing = requiredFields.filter((field) => !body[field]);
    if (missing.length > 0) {
      return NextResponse.json(
        {
          success: false,
          message: `กรุณากรอกข้อมูลให้ครบถ้วน: ${missing.join(', ')}`,
        },
        { status: 400 }
      );
    }

    const created = db.create({
      requester_id: body.requester_id,
      full_name: body.full_name,
      department: body.department,
      email: body.email,
      phone: body.phone,
      service_type: body.service_type,
      subject: body.subject,
      description: body.description,
      location: body.location,
      priority: body.priority || 'MEDIUM',
    });

    return NextResponse.json(
      {
        success: true,
        message: 'บันทึกคำร้องขอรับบริการเรียบร้อยแล้ว',
        data: created,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: 'รูปแบบ JSON Body ไม่ถูกต้อง' },
      { status: 400 }
    );
  }
}