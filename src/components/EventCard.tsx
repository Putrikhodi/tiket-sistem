import Link from 'next/link';
import type { EventItem } from '@/types/ticket';

export function EventCard({ event }: { event: EventItem }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <img
        src={event.thumbnail}
        alt={event.title}
        className="h-44 w-full object-cover"
      />
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
            {event.category}
          </span>
          <h2 className="mt-2 line-clamp-1 text-base font-semibold text-slate-900">
            {event.title}
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            {event.dateLabel} · {event.venue}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
          <span className="text-sm font-bold text-slate-900">
            Rp {event.price.toLocaleString('id-ID')}
          </span>
          <Link
            href={`/events/${event.id}`}
            className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
          >
            Pilih Tiket
          </Link>
        </div>
      </div>
    </article>
  );
}