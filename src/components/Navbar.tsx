'use client';

import Link from 'next/link';
import { useTicketStore } from '@/store/useTicketStore';

export function Navbar() {
  const bookings = useTicketStore((s) => s.bookings);

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-base font-bold text-slate-900">
          TiketKu
        </Link>
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="text-slate-600 hover:text-slate-900">
            Event
          </Link>
          <Link
            href="/my-tickets"
            className="flex items-center gap-1.5 text-slate-600 hover:text-slate-900"
          >
            <span>Tiket Saya</span>
            <span className="rounded-full bg-slate-900 px-2 py-0.5 text-xs text-white">
              {bookings.length}
            </span>
          </Link>
        </div>
      </nav>
    </header>
  );
}