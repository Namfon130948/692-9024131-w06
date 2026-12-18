'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const linkClass = (path: string) =>
    `rounded-lg px-3.5 py-2 text-sm font-medium transition ${
      pathname === path
        ? 'bg-indigo-600 text-white shadow-sm'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-indigo-600">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm text-white">
            W06
          </span>
          <span className="text-base text-slate-800">University Service</span>
        </Link>

        <div className="flex flex-wrap items-center gap-1.5">
          <Link href="/" className={linkClass('/')}>
            หน้าแรก
          </Link>
          <Link href="/requests/new" className={linkClass('/requests/new')}>
            แจ้งขอรับบริการ
          </Link>
          <a
            href="/api/requests"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            API ทั้งหมด (JSON)
          </a>
          <a
            href="/api/requests/1"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            API ID: 1
          </a>
        </div>
      </div>
    </nav>
  );
}