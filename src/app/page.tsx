import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-[calc(100vh-65px)] bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 px-4 py-14">
      <div className="mx-auto max-w-4xl text-center">
        <span className="inline-block rounded-full bg-indigo-100 px-3.5 py-1 text-xs font-semibold text-indigo-700">
          Database: university_service_w06
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          ระบบให้บริการภายในมหาวิทยาลัย
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
          เลือกเมนูด้านล่างเพื่อเปิดแบบฟอร์มแจ้งขอรับบริการ หรือทดสอบเรียกดูข้อมูลผ่าน RESTful API
        </p>

        {/* Action Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 text-left sm:grid-cols-3">
          <Link
            href="/requests/new"
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md"
          >
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-lg font-bold text-indigo-600">
              +
            </div>
            <h2 className="text-lg font-semibold text-slate-900 group-hover:text-indigo-600">
              แบบฟอร์มแจ้งขอรับบริการ
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              กรอกข้อมูลคำร้องใหม่และบันทึกเข้าสู่ระบบผ่าน POST /api/requests
            </p>
          </Link>

          <a
            href="/api/requests"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md"
          >
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-sm font-bold text-emerald-700">
              GET
            </div>
            <h2 className="text-lg font-semibold text-slate-900 group-hover:text-emerald-700">
              ดูข้อมูลทั้งหมด (JSON)
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              เปิดดูรายการคำร้องทั้งหมดที่บันทึกไว้ผ่าน /api/requests
            </p>
          </a>

          <a
            href="/api/requests/1"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-amber-300 hover:shadow-md"
          >
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-sm font-bold text-amber-700">
              ID
            </div>
            <h2 className="text-lg font-semibold text-slate-900 group-hover:text-amber-700">
              ดูข้อมูลตาม ID (JSON)
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              ตัวอย่างการดึงข้อมูลเฉพาะรายการที่ 1 ผ่าน /api/requests/1
            </p>
          </a>
        </div>
      </div>
    </main>
  );
}