'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Ticketing error:', error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl items-center px-4 py-12">
      <div className="w-full rounded-2xl border border-rose-200 bg-white p-6 text-center shadow-sm">
        <span className="inline-block rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700">
          Gangguan Koneksi / API
        </span>
        <h1 className="mt-3 text-xl font-bold text-slate-900">
          Gagal memuat data tiket
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          API publik mungkin sedang bermasalah atau batas permintaan tercapai.
          Coba muat ulang beberapa saat lagi.
        </p>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            Coba Lagi
          </button>
          <Link
            href="/my-tickets"
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Lihat Tiket Saya
          </Link>
        </div>
      </div>
    </main>
  );
}