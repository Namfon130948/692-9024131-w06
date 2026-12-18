'use client';

import { useState } from 'react';

export default function NewServiceRequestPage() {
  const [formData, setFormData] = useState({
    requester_id: '',
    full_name: '',
    department: '',
    email: '',
    phone: '',
    service_type: 'IT',
    subject: '',
    description: '',
    location: '',
    priority: 'MEDIUM',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
    requestCode?: string;
  }>({ type: null, message: '' });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: '' });

    try {
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await res.json();
      if (res.ok) {
        setStatus({
          type: 'success',
          message: 'บันทึกคำร้องขอรับบริการเรียบร้อยแล้ว',
          requestCode: result.data.request_code,
        });
        setFormData({
          requester_id: '',
          full_name: '',
          department: '',
          email: '',
          phone: '',
          service_type: 'IT',
          subject: '',
          description: '',
          location: '',
          priority: 'MEDIUM',
        });
      } else {
        setStatus({
          type: 'error',
          message: result.message || 'ไม่สามารถส่งคำร้องได้ กรุณาตรวจสอบข้อมูลอีกครั้ง',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'เกิดข้อผิดพลาดในการเชื่อมต่อเซิร์ฟเวอร์',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20';
  const labelClass = 'mb-1.5 block text-sm font-medium text-slate-700';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        {/* Header Card */}
        <div className="mb-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 p-8 text-white shadow-lg">
          <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur-sm">
            University Service Request • W06
          </span>
          <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
            แบบฟอร์มแจ้งขอรับบริการภายในมหาวิทยาลัย
          </h1>
          <p className="mt-2 text-sm text-indigo-100">
            กรุณากรอกข้อมูลให้ครบถ้วน เพื่อให้เจ้าหน้าที่ดำเนินการได้อย่างรวดเร็ว
          </p>
        </div>

        {/* Status Alert */}
        {status.type && (
          <div
            className={`mb-6 rounded-xl border p-4 shadow-sm ${
              status.type === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                : 'border-rose-200 bg-rose-50 text-rose-800'
            }`}
          >
            <p className="font-semibold">
              {status.type === 'success' ? 'ส่งคำร้องสำเร็จ!' : 'เกิดข้อผิดพลาด'}
            </p>
            <p className="mt-0.5 text-sm">{status.message}</p>
            {status.requestCode && (
              <p className="mt-2 inline-block rounded-md bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-900">
                เลขที่คำร้อง: {status.requestCode}
              </p>
            )}
          </div>
        )}

        {/* Form Card */}
        <form
          onSubmit={handleSubmit}
          className="space-y-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-8"
        >
          {/* Section 1 */}
          <section>
            <h2 className="mb-4 border-b border-slate-100 pb-2 text-base font-semibold text-slate-900">
              1. ข้อมูลผู้แจ้ง
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  รหัสนักศึกษา / บุคลากร <span className="text-rose-500">*</span>
                </label>
                <input
                  name="requester_id"
                  value={formData.requester_id}
                  onChange={handleChange}
                  placeholder="เช่น 6501001234"
                  required
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>
                  ชื่อ-นามสกุล <span className="text-rose-500">*</span>
                </label>
                <input
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  placeholder="เช่น นายสมชาย ใจดี"
                  required
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>
                  คณะ / หน่วยงาน <span className="text-rose-500">*</span>
                </label>
                <input
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  placeholder="เช่น คณะวิศวกรรมศาสตร์"
                  required
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>
                  อีเมลมหาวิทยาลัย <span className="text-rose-500">*</span>
                </label>
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="somchai@university.ac.th"
                  required
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>
                  เบอร์โทรศัพท์ติดต่อ <span className="text-rose-500">*</span>
                </label>
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="เช่น 081-234-5678"
                  required
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="mb-4 border-b border-slate-100 pb-2 text-base font-semibold text-slate-900">
              2. รายละเอียดคำร้อง
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  ประเภทบริการ <span className="text-rose-500">*</span>
                </label>
                <select
                  name="service_type"
                  value={formData.service_type}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="IT">บริการด้านไอที / เครือข่าย</option>
                  <option value="FACILITY">ซ่อมบำรุงอาคารสถานที่</option>
                  <option value="AV_EQUIPMENT">อุปกรณ์โสตทัศนูปกรณ์</option>
                  <option value="VEHICLE">บริการยานพาหนะ</option>
                  <option value="OTHER">อื่น ๆ</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>ระดับความเร่งด่วน</label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="LOW">ต่ำ (LOW)</option>
                  <option value="MEDIUM">ปานกลาง (MEDIUM)</option>
                  <option value="HIGH">สูง (HIGH)</option>
                  <option value="URGENT">เร่งด่วน (URGENT)</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>
                  หัวข้อคำร้อง <span className="text-rose-500">*</span>
                </label>
                <input
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="เช่น เครื่องฉายโปรเจคเตอร์ไม่ติด"
                  required
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>
                  สถานที่ / อาคาร / ห้อง <span className="text-rose-500">*</span>
                </label>
                <input
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="เช่น อาคาร 3 ห้อง 304"
                  required
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>
                  รายละเอียดเพิ่มเติม <span className="text-rose-500">*</span>
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  placeholder="อธิบายอาการหรือความต้องการเพิ่มเติม..."
                  required
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* Submit */}
          <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="reset"
              onClick={() =>
                setFormData({
                  requester_id: '',
                  full_name: '',
                  department: '',
                  email: '',
                  phone: '',
                  service_type: 'IT',
                  subject: '',
                  description: '',
                  location: '',
                  priority: 'MEDIUM',
                })
              }
              className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              ล้างข้อมูล
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? 'กำลังส่งข้อมูล...' : 'ส่งคำร้องขอรับบริการ'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}