// src/app/events/[id]/page.tsx
import { notFound } from 'next/navigation';
import { BookingForm } from '@/components/BookingForm';
import { getEventById } from '@/lib/events';

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const event = await getEventById(id);
  if (!event) notFound();

  return (
    <main className="mx-auto grid max-w-4xl gap-8 px-4 py-8 md:grid-cols-2">
      <div>
        <img
          src={event.thumbnail}
          alt={event.title}
          className="h-64 w-full rounded-xl object-cover"
        />
        <h1 className="mt-4 text-2xl font-bold">{event.title}</h1>
        <p className="mt-1 text-sm text-slate-500">
          {event.dateLabel} · {event.venue}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-slate-700">
          {event.description}
        </p>
      </div>
      <BookingForm event={event} />
    </main>
  );
}