export interface ServiceRequest {
  id: number;
  request_code: string;
  requester_id: string;
  full_name: string;
  department: string;
  email: string;
  phone: string;
  service_type: 'IT' | 'FACILITY' | 'AV_EQUIPMENT' | 'VEHICLE' | 'OTHER';
  subject: string;
  description: string;
  location: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  created_at: string;
}

const requests: ServiceRequest[] = [
  {
    id: 1,
    request_code: 'REQ-2026-0001',
    requester_id: '6501001234',
    full_name: 'นายสมชาย ใจดี',
    department: 'คณะวิศวกรรมศาสตร์',
    email: 'somchai@university.ac.th',
    phone: '081-234-5678',
    service_type: 'IT',
    subject: 'เครื่องฉายโปรเจคเตอร์ไม่ติด',
    description: 'เปิดเครื่องแล้วไม่มีสัญญาณภาพออกจอ',
    location: 'อาคาร 3 ห้อง 304',
    priority: 'HIGH',
    status: 'PENDING',
    created_at: new Date().toISOString(),
  },
];

export const db = {
  getAll: () => requests,
  getById: (id: number) => requests.find((item) => item.id === id),
  create: (
    data: Omit<ServiceRequest, 'id' | 'request_code' | 'status' | 'created_at'>
  ) => {
    const nextId =
      requests.length > 0 ? Math.max(...requests.map((r) => r.id)) + 1 : 1;
    const newItem: ServiceRequest = {
      id: nextId,
      request_code: `REQ-2026-${String(nextId).padStart(4, '0')}`,
      ...data,
      priority: data.priority || 'MEDIUM',
      status: 'PENDING',
      created_at: new Date().toISOString(),
    };
    requests.push(newItem);
    return newItem;
  },
};