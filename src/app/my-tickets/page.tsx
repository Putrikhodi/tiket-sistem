'use client';

import Link from 'next/link';
import { useTicketStore } from '@/store/useTicketStore';

export default function MyTicketsPage() {
  const bookings = useTicketStore((s) => s.bookings);
  const clearBookings = useTicketStore((s) => s.clearBookings);

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Tiket Saya</h1>
        {bookings.length > 0 && (
          <button
            type="button"
            onClick={clearBookings}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
          >
            Hapus Semua
          </button>
        )}
      </div>

      {bookings.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <p className="text-sm text-slate-600">Belum ada tiket yang dipesan.</p>
          <Link
            href="/"
            className="mt-4 inline-block rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            Cari Event
          </Link>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {bookings.map((ticket) => (
            <article
              key={ticket.bookingCode}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-slate-200 pb-3">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Kode Booking
                  </span>
                  <p className="font-mono text-base font-bold text-slate-900">
                    {ticket.bookingCode}
                  </p>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                  Aktif
                </span>
              </div>

              <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                <p>
                  <span className="text-slate-500">Event:</span>{' '}
                  <span className="font-medium">{ticket.eventTitle}</span>
                </p>
                <p>
                  <span className="text-slate-500">Pemesan:</span>{' '}
                  <span className="font-medium">{ticket.buyerName}</span>
                </p>
                <p>
                  <span className="text-slate-500">Jumlah:</span>{' '}
                  <span className="font-medium">{ticket.quantity} tiket</span>
                </p>
                <p>
                  <span className="text-slate-500">Total:</span>{' '}
                  <span className="font-semibold">
                    Rp {ticket.totalPrice.toLocaleString('id-ID')}
                  </span>
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}