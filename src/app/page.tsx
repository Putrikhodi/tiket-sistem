// src/app/page.tsx
import { EventCard } from '@/components/EventCard';
import { getEvents } from '@/lib/events';

export default async function HomePage() {
  const events = await getEvents();

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900">Daftar Event</h1>
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </main>
  );
}