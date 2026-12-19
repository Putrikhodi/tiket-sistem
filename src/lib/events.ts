import type { EventItem } from '@/types/ticket';

interface DummyProduct {
  id: number;
  title: string;
  category: string;
  price: number;
  thumbnail: string;
  description: string;
}

function mapToEvent(p: DummyProduct): EventItem {
  return {
    id: String(p.id),
    title: `${p.title} — Live Showcase`,
    category: p.category,
    dateLabel: '14 Feb 2027 • 19:30 WIB',
    venue: 'Hall Utama',
    price: Math.round(p.price * 15000),
    thumbnail: p.thumbnail,
    description: p.description,
  };
}

export async function getEvents(): Promise<EventItem[]> {
  const res = await fetch('https://dummyjson.com/products?limit=9', {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Gagal memuat daftar event');
  const data = (await res.json()) as { products: DummyProduct[] };
  return data.products.map(mapToEvent);
}

export async function getEventById(id: string): Promise<EventItem | null> {
  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    cache: 'no-store',
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error('Gagal memuat detail event');
  const product = (await res.json()) as DummyProduct;
  return mapToEvent(product);
}