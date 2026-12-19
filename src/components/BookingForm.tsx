'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTicketStore } from '@/store/useTicketStore';
import type { EventItem } from '@/types/ticket';

export function BookingForm({ event }: { event: EventItem }) {
  const router = useRouter();
  const addBooking = useTicketStore((s) => s.addBooking);

  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');

  const totalPrice = event.price * quantity;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!buyerName.trim() || !buyerEmail.includes('@')) {
      setError('Isi nama lengkap dan email yang valid.');
      return;
    }

    setError('');
    addBooking({
      bookingCode: `TKT-${Date.now().toString(36).toUpperCase()}`,
      eventId: event.id,
      eventTitle: event.title,
      buyerName: buyerName.trim(),
      buyerEmail: buyerEmail.trim(),
      quantity,
      totalPrice,
      createdAt: new Date().toISOString(),
    });

    router.push('/my-tickets');
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border p-5">
      <h3 className="text-lg font-semibold">Form Pemesanan</h3>
      {error && <p className="text-sm text-red-600">{error}</p>}

      <div>
        <label className="block text-sm font-medium">Nama Lengkap</label>
        <input
          value={buyerName}
          onChange={(e) => setBuyerName(e.target.value)}
          className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Email</label>
        <input
          type="email"
          value={buyerEmail}
          onChange={(e) => setBuyerEmail(e.target.value)}
          className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Jumlah Tiket</label>
        <input
          type="number"
          min={1}
          max={10}
          value={quantity}
          onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
          className="mt-1 w-full rounded-lg border px-3 py-2 text-sm"
        />
      </div>

      <div className="flex items-center justify-between border-t pt-3 text-sm font-semibold">
        <span>Total</span>
        <span>Rp {totalPrice.toLocaleString('id-ID')}</span>
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-slate-900 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
      >
        Konfirmasi Tiket
      </button>
    </form>
  );
}